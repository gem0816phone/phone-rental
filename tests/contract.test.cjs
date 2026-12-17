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
    rows: rows.map((values) => {
      const row = {
        cells: [],
        getNumCells() { return this.cells.length; },
        getCell(index) { return this.cells[index]; }
      };
      row.cells = values.map((value) => ({
        text: value,
        getText() { return this.text; },
        setWidth(width) { this.width = width; },
        merge() {
          const index = row.cells.indexOf(this);
          row.cells[index - 1].text += this.text;
          row.cells.splice(index, 1);
        },
        clear() { this.text = ''; },
        appendParagraph(value) { this.text += value; }
      }));
      return row;
    }),
    getNumRows() { return this.rows.length; },
    getRow(index) { return this.rows[index]; }
  };
  return table;
}

test('one equipment item uses only two columns within table width', () => {
  const context = loadScript();
  context.styleContractTable_ = () => {};
  let table;
  context.body = { appendTable(rows) { table = makeTable(rows); return table; } };
  context.rowData = { '租借設備清單': 'vivo X300 Ultra 12/256GB' };
  vm.runInContext('appendContractEquipmentTable_(body, rowData)', context);

  assert.deepEqual(Array.from(table.rows, (row) => row.getNumCells()), [2, 2]);
  assert.equal(table.getRow(0).getCell(0).width, 38);
  assert.equal(table.getRow(0).getCell(1).width, 482);
  assert.equal(table.getRow(1).getCell(1).text, 'vivo X300 Ultra 12/256GB');
});

test('odd final equipment item spans the remaining table width', () => {
  const context = loadScript();
  context.styleContractTable_ = () => {};
  let table;
  context.body = { appendTable(rows) { table = makeTable(rows); return table; } };
  context.rowData = { '租借設備清單': 'A\nB\nC' };
  vm.runInContext('appendContractEquipmentTable_(body, rowData)', context);

  assert.deepEqual(Array.from(table.rows, (row) => row.getNumCells()), [4, 4, 2]);
  assert.equal(table.getRow(2).getCell(1).text, 'C');
  assert.equal(table.getRow(2).getCell(0).width, 38);
  assert.equal(table.getRow(2).getCell(1).width, 482);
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

function runUnsignedEquipmentRepair(rows) {
  const context = loadScript();
  const oldTable = makeTable(rows);
  oldTable.getType = () => 'TABLE';
  oldTable.asTable = () => oldTable;
  const originalBody = {
    getNumChildren: () => 1,
    getChild: () => oldTable,
    getChildIndex: () => 0
  };
  const copiedTable = makeTable(rows);
  copiedTable.asTable = () => copiedTable;
  const copiedBody = {
    children: [copiedTable],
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
  return { oldTable, originalBody, copiedBody, cells, copy, pdf };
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

test('unsigned odd-item repair widens the final cell and updates the old contract text', () => {
  const { oldTable, copiedBody } = runUnsignedEquipmentRepair([
    ['項次', '設備 / 配件', '項次', '設備 / 配件'],
    ['1', 'vivo X300 Ultra', '2', 'G2 Ultra 增距鏡'],
    ['3', 'X300 Ultra 專用攝影手機殼']
  ]);

  assert.equal(oldTable.getRow(2).getCell(1).width, undefined);
  assert.deepEqual(Array.from(copiedBody.children[0].rows, (row) => row.getNumCells()), [4, 4, 2]);
  assert.equal(copiedBody.children[0].getRow(2).getCell(1).width, 482);
  assert.deepEqual(copiedBody.replacements, [[
    '面交時會確認設備皆為正常狀態，並拍照留存紀錄。',
    '面交時請確認設備皆為正常狀態，若有問題請當場提出。'
  ]]);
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
