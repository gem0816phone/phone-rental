const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function loadScript(overrides = {}) {
  const source = fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8');
  const context = vm.createContext({ ...overrides });
  vm.runInContext(source, context);
  return context;
}

function makeTable(rows) {
  const table = {
    widths: [],
    setColumnWidth(index, width) { this.widths[index] = width; },
    getColumnWidth(index) { return this.widths[index]; },
    removeRow(index) { this.rows.splice(index, 1); },
    rows: rows.map((values) => {
      const row = {
        cells: [],
        getNumCells() { return this.cells.length; },
        getCell(index) { return this.cells[index]; }
      };
      row.cells = Array.from(values, (value, column) => ({
        text: value,
        getText() { return this.text; },
        setWidth(width) { table.setColumnWidth(column, width); },
        get width() { return table.widths[column]; }
      }));
      return row;
    }),
    getNumRows() { return this.rows.length; },
    getRow(index) { return this.rows[index]; }
  };
  return table;
}

function makeDocs(getTable) {
  const merges = [];
  return {
    merges,
    Documents: {
      get() {
        const table = getTable();
        const tableRows = table.rows.map((row) => ({
          tableCells: row.cells.map((cell) => ({
            content: [{ paragraph: { elements: [{ textRun: { content: cell.text + '\n' } }] } }],
            tableCellStyle: { columnSpan: cell.span || 1 }
          }))
        }));
        return { revisionId: 'r1', body: { content: [
          { startIndex: 5, table: { columns: 4, tableRows: [{ tableCells: [{ content: [] }] }] } },
          { startIndex: 88, table: { columns: 4, tableRows } }
        ] } };
      },
      batchUpdate(request, id) {
        const range = request.requests[0].mergeTableCells.tableRange;
        merges.push({ id, range, revision: request.writeControl.requiredRevisionId });
        const { rowIndex, columnIndex } = range.tableCellLocation;
        const row = getTable().getRow(rowIndex);
        row.cells[columnIndex].span = range.columnSpan;
        row.cells.splice(columnIndex + 1, range.columnSpan - 1);
      }
    }
  };
}

for (const count of [1, 2, 3, 4, 5, 6]) {
  test(`equipment table keeps every row within 520 pt for ${count} item(s)`, () => {
    let table;
    const context = loadScript({ Docs: makeDocs(() => table) });
    context.styleContractTable_ = () => {};
    const body = { appendTable(rows) { table = makeTable(rows); return table; } };
    const items = Array.from({ length: count }, (_, i) => 'Item ' + (i + 1));
    context.writeEquipmentTable_(body, items);
    context.mergeEquipmentTail_('NEW', items);
    assert.deepEqual(table.widths, count === 1 ? [38, 482] : [38, 222, 38, 222]);
    const needsMerge = count > 1 && count % 2 === 1;
    assert.equal(context.Docs.merges.length, needsMerge ? 1 : 0);
    if (needsMerge) {
      const { id, range, revision } = context.Docs.merges[0];
      assert.equal(id, 'NEW');
      assert.equal(revision, 'r1');
      assert.deepEqual(JSON.parse(JSON.stringify(range)), {
        tableCellLocation: { tableStartLocation: { index: 88 }, rowIndex: Math.ceil(count / 2), columnIndex: 1 },
        rowSpan: 1, columnSpan: 3
      });
    }
    const output = [];
    for (const [index, row] of table.rows.entries()) {
      let col = 0;
      let width = 0;
      for (const cell of row.cells) {
        for (let j = 0; j < (cell.span || 1); j++) width += table.widths[col++];
        if (index) output.push(cell.text);
      }
      assert.equal(width, 520);
    }
    assert.deepEqual(output, items.flatMap((item, i) => [String(i + 1), item]));
  });
}

test('an oversized shared second column stops export', () => {
  const context = loadScript();
  context.styleContractTable_ = () => {};
  const table = makeTable([['項次', '設備 / 配件', '項次', '設備 / 配件']]);
  table.getColumnWidth = (index) => [38, 482, 38, 222][index];
  assert.throws(() => context.styleEquipmentTable_(table, 1), /欄寬不正確/);
});

test('existing contract files block generation even if status was changed', () => {
  const context = loadScript();
  const rowData = { '預約編號': 'G1234501', '合約狀態': '草稿', '合約PDF': 'https://example.com/contract.pdf' };
  let createCount = 0;
  let releaseCount = 0;
  context.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => { releaseCount += 1; } }) };
  context.getRowContext_ = () => ({ headers: [], rowData });
  context.validateContractDetail_ = () => {};
  context.createContractFiles_ = () => { createCount += 1; return {}; };
  context.writeContractResult_ = () => '';
  context.sheet = {};

  assert.throws(() => vm.runInContext('generateContractForRow_(sheet, 2)', context), /已有合約/);
  assert.equal(createCount, 0);
  assert.equal(releaseCount, 1);
});

test('a second generation request cannot replace the first contract', () => {
  const context = loadScript();
  const rowData = { '預約編號': 'G1234501', '合約狀態': '草稿' };
  let createCount = 0;
  context.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) };
  context.getRowContext_ = () => ({ headers: [], rowData });
  context.validateContractDetail_ = () => {};
  context.createContractFiles_ = () => { createCount += 1; return { pdfUrl: 'https://example.com/first.pdf' }; };
  context.writeContractResult_ = () => {
    rowData['合約狀態'] = '已產生';
    rowData['合約PDF'] = 'https://example.com/first.pdf';
    return 'https://example.com/sign';
  };
  context.sheet = {};

  vm.runInContext('generateContractForRow_(sheet, 2)', context);
  assert.throws(() => vm.runInContext('generateContractForRow_(sheet, 2)', context), /已有合約/);
  assert.equal(createCount, 1);
  assert.equal(rowData['合約PDF'], 'https://example.com/first.pdf');
});

test('draft refresh preserves existing formulas and manual values', () => {
  const context = loadScript();
  context.findRowByHeaderValue_ = () => 2;
  context.ensureSheetSize_ = () => {};
  context.formatContractSheet_ = () => {};
  const headers = ['預約編號', '合約狀態', '出租人姓名', '簽名連結', '租借設備清單'];
  const values = ['G1234501', '草稿', '手動姓名', '點我簽名', '舊設備'];
  const formulas = ['', '', '', '=HYPERLINK("https://example.com/sign","點我簽名")', ''];
  const writes = [];
  const sheet = {
    getLastRow: () => 2,
    getMaxRows: () => 2,
    getRange(row, column, height, width) {
      if (width) {
        return { getDisplayValues: () => [values], getFormulas: () => [formulas] };
      }
      return { setValue(value) { writes.push([column, value]); values[column - 1] = value; } };
    }
  };
  context.sheet = sheet;
  context.headers = headers;
  context.detail = { '預約編號': 'G1234501', '合約狀態': '草稿', '出租人姓名': '預設姓名', '租借設備清單': '新設備' };
  vm.runInContext('upsertContractDetail_(sheet, headers, detail)', context);

  assert.deepEqual(writes, [[5, '新設備']]);
  assert.equal(values[2], '手動姓名');
  assert.match(formulas[3], /^=HYPERLINK/);
});

test('generated contract detail is not refreshed over its linked files', () => {
  const context = loadScript();
  context.findRowByHeaderValue_ = () => 2;
  context.ensureSheetSize_ = () => {};
  context.formatContractSheet_ = () => {};
  const headers = ['預約編號', '合約狀態', '合約文件', '租借設備清單'];
  const values = ['G1234501', '已產生', 'https://example.com/first', '原設備'];
  const writes = [];
  context.sheet = {
    getLastRow: () => 2,
    getMaxRows: () => 2,
    getRange(row, column, height, width) {
      if (width) {
        return { getDisplayValues: () => [values], getFormulas: () => [[...headers.map(() => '')]] };
      }
      return { setValue(value) { writes.push([column, value]); } };
    }
  };
  context.headers = headers;
  context.detail = { '預約編號': 'G1234501', '租借設備清單': '新設備' };

  assert.throws(() => vm.runInContext('upsertContractDetail_(sheet, headers, detail)', context), /已有合約/);
  assert.deepEqual(writes, []);
});

test('signature lookup reads the contract row without reformatting the sheet', () => {
  const context = loadScript();
  const sheet = {};
  context.getReservationSpreadsheet_ = () => ({ getSheetByName: () => sheet });
  context.getContractSheet_ = () => { throw new Error('unexpected sheet formatting'); };
  context.ensureContractHeaders_ = () => { throw new Error('unexpected header formatting'); };
  context.getSheetHeaders_ = () => ['預約編號', '簽名金鑰'];
  context.findRowByHeaderValue_ = () => 2;
  context.getRowContext_ = () => ({ sheet, row: 2, rowData: { '預約編號': 'G3982501', '簽名金鑰': 'token' } });

  const result = vm.runInContext('getSignatureContractContext_("G3982501", "token")', context);
  assert.equal(result.sheet, sheet);
  assert.equal(result.row, 2);
});

test('signed contracts cannot enter the layout repair path', () => {
  const context = loadScript();
  context.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) };
  context.getRowContext_ = () => ({ rowData: { '合約狀態': '已簽署', '簽名狀態': '已簽署' } });
  context.getContractFolder_ = () => { throw new Error('must not touch Drive'); };
  context.sheet = {};

  assert.throws(() => vm.runInContext('repairUnsignedContractEquipmentTable_(sheet, 2)', context), /只能修復/);
});

function runUnsignedEquipmentRepair(rows, { docsAvailable = true, ignoredMerge = false } = {}) {
  const context = loadScript();
  const oldTable = makeTable(rows);
  oldTable.getType = () => 'TABLE';
  oldTable.asTable = () => oldTable;
  const originalBody = {
    getTables: () => [oldTable],
    getChild: () => oldTable,
    getChildIndex: () => 0
  };
  const copiedTable = makeTable(rows);
  copiedTable.asTable = () => copiedTable;
  const copiedBody = {
    children: [copiedTable],
    getTables() { return this.children; },
    getChildIndex(child) { return this.children.indexOf(child); },
    replacements: [],
    getChild: (index) => copiedBody.children[index],
    insertTable(index, rows) {
      const replacement = makeTable(rows);
      copiedBody.children.splice(index, 0, replacement);
      return replacement;
    },
    removeChild(child) { copiedBody.children.splice(copiedBody.children.indexOf(child), 1); },
    replaceText(before, after) { this.replacements.push([before, after]); }
  };
  if (docsAvailable) context.Docs = makeDocs(() => copiedBody.children[0]);
  if (ignoredMerge) context.Docs.Documents.batchUpdate = () => ({});
  context.console = { warn() {} };
  const file = {
    getName: () => 'G3982501 設備租借合約書',
    makeCopy: () => copy
  };
  const copy = {
    getId: () => 'COPY',
    getUrl: () => 'https://docs.google.com/document/d/COPY/edit',
    getAs: () => ({ setName() { return this; } })
  };
  const pdf = { getUrl: () => 'https://drive.google.com/file/d/NEW/view' };
  const folder = { createFile: () => pdf };
  const cells = {};
  const sheet = { getRange: (row, column) => (cells[column] ||= {
    setNote(value) { this.note = value; },
    setValue(value) { this.value = value; }
  }) };
  context.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) };
  context.getRowContext_ = () => ({ headers: ['合約文件', '合約PDF'], rowData: {
    '合約狀態': '已產生',
    '簽名狀態': '待簽署',
    '合約文件': 'https://docs.google.com/document/d/OLD/edit',
    '合約PDF': 'https://drive.google.com/file/d/OLDPDF/view'
  } });
  context.getContractFolder_ = () => folder;
  context.DriveApp = { getFileById: () => file };
  context.DocumentApp = { ElementType: { TABLE: 'TABLE' }, openById: (id) => ({
    getBody: () => id === 'COPY' ? copiedBody : originalBody,
    saveAndClose: () => {}
  }) };
  context.styleContractTable_ = () => {};
  context.shareContractFile_ = () => {};
  context.Utilities = { sleep: () => {} };
  context.MimeType = { PDF: 'application/pdf' };
  context.sheet = sheet;

  vm.runInContext('repairUnsignedContractEquipmentTable_(sheet, 2)', context);
  return { oldTable, originalBody, copiedBody, cells, copy, pdf, merges: context.Docs?.merges };
}

test('unsigned one-item repair keeps the original and changes only document links', () => {
  const { oldTable, originalBody, copiedBody, cells, copy, pdf } = runUnsignedEquipmentRepair([
    ['項次', '設備 / 配件', '項次', '設備 / 配件'],
    ['1', 'vivo X300 Ultra']
  ]);
  assert.equal(originalBody.getChild(0), oldTable);
  assert.equal(copiedBody.children[0].getRow(0).getNumCells(), 2);
  assert.equal(copiedBody.children[0].getRow(1).getCell(1).text, 'vivo X300 Ultra');
  assert.equal(copiedBody.children[0].getRow(1).getCell(1).width, 482);
  assert.equal(cells[1].value, copy.getUrl());
  assert.equal(cells[2].value, pdf.getUrl());
  assert.match(cells[2].note, /OLDPDF/);
});

const oldEquipmentRows = [
  ['項次', '設備 / 配件', '項次', '設備 / 配件'],
  ['1', 'vivo X300 Ultra 12/256GB', '2', 'G2 Ultra 增距鏡 400mm'],
  ['3', '\nX300 Ultra 專用攝影手機殼']
];

test('repair rebuilds the copy, keeping the upper right item and removing the blank line', () => {
  const { oldTable, copiedBody, merges } = runUnsignedEquipmentRepair(oldEquipmentRows);
  assert.equal(oldTable.getRow(2).getCell(1).width, undefined);
  const table = copiedBody.children[0];
  assert.equal(merges[0].id, 'COPY');
  assert.deepEqual(table.widths, [38, 222, 38, 222]);
  assert.equal(table.getRow(1).getCell(3).text, 'G2 Ultra 增距鏡 400mm');
  assert.equal(table.getRow(2).getCell(1).span, 3);
  assert.equal(table.getRow(2).getCell(1).text, 'X300 Ultra 專用攝影手機殼');
  assert.deepEqual(copiedBody.replacements, [[
    '面交時會確認設備皆為正常狀態，並拍照留存紀錄。',
    '面交時請確認設備皆為正常狀態，若有問題請當場提出。'
  ]]);
});

test('unavailable Docs API uses a separate full-width two-column tail on the copy', () => {
  const { copiedBody } = runUnsignedEquipmentRepair(oldEquipmentRows, { docsAvailable: false });
  const [top, tail] = copiedBody.children;
  assert.equal(top.getNumRows(), 2);
  assert.deepEqual(top.widths, [38, 222, 38, 222]);
  assert.equal(top.getRow(1).getCell(3).text, 'G2 Ultra 增距鏡 400mm');
  assert.deepEqual(tail.widths, [38, 482]);
  assert.deepEqual(tail.getRow(0).cells.map((cell) => cell.text), ['3', 'X300 Ultra 專用攝影手機殼']);
});

test('repair rejects missing equipment or broken numbering before copying', () => {
  const [header, pair, tail] = oldEquipmentRows;
  assert.throws(() => runUnsignedEquipmentRepair([header, ['1', 'A', '2', ''], tail]), /不完整/);
  assert.throws(() => runUnsignedEquipmentRepair([header, pair, ['5', 'C']]), /不完整/);
  assert.throws(() => runUnsignedEquipmentRepair([header, pair]), /不是單數/);
});

test('read-back catches a merge that returned success without spanning the row', () => {
  const { copiedBody } = runUnsignedEquipmentRepair(oldEquipmentRows, { ignoredMerge: true });
  const [top, tail] = copiedBody.children;
  assert.deepEqual(top.widths, [38, 222, 38, 222]);
  assert.deepEqual(tail.widths, [38, 482]);
  assert.equal(top.getRow(1).getCell(3).text, 'G2 Ultra 增距鏡 400mm');
  assert.equal(tail.getRow(0).getCell(1).text, 'X300 Ultra 專用攝影手機殼');
});

test('manager repair checkbox is appended below signed PDF repair without clearing data', () => {
  const context = loadScript();
  const ranges = {};
  const sheet = {
    getMaxRows: () => 10,
    getMaxColumns: () => 3,
    getRange(address) {
      return (ranges[address] ||= {
        getDisplayValue: () => '',
        setValues(value) { this.values = value; return this; },
        setBackground() { return this; },
        setFontWeight() { return this; },
        setFontColor() { return this; },
        setFontSize() { return this; },
        setVerticalAlignment() { return this; },
        setWrap() { return this; },
        clearDataValidations() { return this; },
        insertCheckboxes() { return this; },
        setValue(value) { this.value = value; return this; },
        setHorizontalAlignment() { return this; }
      });
    },
    clear() { throw new Error('existing manager data must remain'); }
  };
  context.sheet = sheet;

  vm.runInContext('ensureContractManagerRepairAction_(sheet)', context);
  assert.equal(ranges['A10:C10'].values[0][0], '修復未簽署合約設備表格');
  assert.equal(ranges.B10.value, false);
});

test('manager row 10 routes to unsigned equipment repair', () => {
  const context = loadScript();
  const writes = [];
  const sheet = { getName: () => '合約操作' };
  const range = {
    getSheet: () => sheet,
    getColumn: () => 2,
    getRow: () => 10,
    setValue: (value) => writes.push(value)
  };
  context.repairUnsignedContractEquipmentFromManager_ = () => '已修復 G4567813';
  context.writeContractManagerStatus_ = (message) => writes.push(message);
  context.event = { range, value: 'TRUE' };

  vm.runInContext('onContractManagerEdit_(event)', context);
  assert.deepEqual(writes, [false, '已修復 G4567813']);
});

test('phone stand column is appended without rebuilding existing reservations', () => {
  const context = loadScript();
  const headers = Array.from(vm.runInContext('HEADERS', context));
  const values = ['existing reservation'];
  let columnCount = headers.length;
  const sheet = {
    getLastRow: () => 2,
    getLastColumn: () => headers.length,
    getMaxRows: () => 2,
    getMaxColumns: () => columnCount,
    insertColumnsAfter(_column, count) { columnCount += count; },
    getRange(row, column) {
      if (row === 1 && column === 1) {
        return { getDisplayValues: () => [headers] };
      }
      return { setValues: ([newHeaders]) => { headers.push(...newHeaders); } };
    },
    clearContents() { throw new Error('existing rows must not be cleared'); }
  };
  context.formatReservationSheet_ = () => { throw new Error('unexpected full-sheet format'); };
  context.sheet = sheet;

  const result = vm.runInContext('ensureHeaders_(sheet, { skipFormat: true })', context);
  assert.equal(result.at(-1), '手機支架');
  assert.equal(columnCount, result.length);
  assert.deepEqual(values, ['existing reservation']);
});

test('phone stand appears in Telegram and contract equipment only when needed', () => {
  const context = loadScript();
  const itemIds = ['vivo-x300-ultra', 'g2-ultra-400mm', 'g2-200mm'];
  context.itemIds = itemIds;
  const withoutStand = vm.runInContext('getContractEquipmentLines_(itemIds, "[組合] vivo X300 Ultra + G2 Ultra 增距鏡", "不需要")', context);
  const withStand = vm.runInContext('getContractEquipmentLines_(itemIds, "[組合] vivo X300 Ultra + G2 Ultra 增距鏡", "需要")', context);
  const telegramWithout = vm.runInContext('getTelegramDetailItems_(itemIds, "[組合] vivo X300 Ultra + G2 Ultra 增距鏡", "不需要")', context);
  const telegramWith = vm.runInContext('getTelegramDetailItems_(itemIds, "[組合] vivo X300 Ultra + G2 Ultra 增距鏡", "需要")', context);
  const stand = '迷你手機支架1.3M(收縮後僅14CM)';

  assert.equal(withoutStand.includes(stand), false);
  assert.equal(telegramWithout.includes(stand), false);
  assert.equal(withStand.filter((item) => item === stand).length, 1);
  assert.equal(telegramWith.filter((item) => item === stand).length, 1);
});

test('concert is included in Telegram but has no reservation or contract column', () => {
  const context = loadScript();
  context.formatTelegramCreatedAt_ = () => 'now';
  context.getTelegramRentalLines_ = () => [];
  context.formatTelegramCompactPeriod_ = () => '12/18';
  context.formatTelegramPickupDateTime_ = () => 'pickup';
  context.formatTelegramReturnDateTime_ = () => 'return';
  context.formatTelegramAmount_ = () => '0';
  context.formatTelegramFeeLabel_ = () => '+ 0 元';
  context.formatTelegramDetailLines_ = (items) => items.join('\n');
  context.rowData = {
    '物品 ID': 'vivo-x300-ultra, g2-ultra-400mm',
    '租借物品': '[組合] vivo X300 Ultra + G2 Ultra 增距鏡',
    '手機支架': '需要',
    '姓名': '客人',
    '電話': '0912345678',
    'thread 帳號': 'test',
    '預估租金': 900
  };

  const message = vm.runInContext('buildTelegramReservationMessage_(rowData, ["2026-12-18"], "演唱會 A")', context);
  assert.match(message, /要使用的演唱會：演唱會 A/);
  assert.match(message, /手機支架：需要/);
  assert.match(message, /迷你手機支架1\.3M/);
  assert.equal(vm.runInContext('HEADERS.includes("要使用的演唱會")', context), false);
  assert.equal(vm.runInContext('CONTRACT_HEADERS.includes("要使用的演唱會")', context), false);
});
