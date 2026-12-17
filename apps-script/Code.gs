const SHEET_NAME = "預約資料";
const SPREADSHEET_NAME = "手機租借預約資料";
const FALLBACK_SPREADSHEET_ID = "1B_5iMvLi1d7rehoQUNY8skj6X4D1ZRhct7v54ejnNvM";
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycby8Wiakvm3uRG045HPYtyOd-BlqDd5f7X_TFDLpOUIWgJkb9VEdo63yJqN6MHe3Rb3TzQ/exec";
const SIGNATURE_PAGE_URL = "https://gem0816phone.github.io/phone-rental/sign.html";
const ITEM_PHONE = "vivo-x300-ultra";
const ITEM_LENS = "g2-ultra-400mm";
const ITEM_LENS_200 = "g2-200mm";
const ITEM_RAYBAN = "ray-ban-meta";
const LENS_CASE_LABEL = "X300 Ultra 專用攝影手機殼";
const PHONE_STAND_HEADER = "手機支架";
const PHONE_STAND_LABEL = "迷你手機支架1.3M(收縮後僅14CM)";
const RESERVATION_OPTIONAL_HEADERS = [PHONE_STAND_HEADER];
const KNOWN_ITEM_IDS = [ITEM_PHONE, ITEM_LENS, ITEM_LENS_200, ITEM_RAYBAN];
const ITEM_LABELS = {
  [ITEM_PHONE]: "vivo X300 Ultra 12/256GB",
  [ITEM_LENS]: "G2 Ultra 增距鏡 400mm",
  [ITEM_LENS_200]: "G2 增距鏡 200mm",
  [ITEM_RAYBAN]: "Ray-Ban Meta 智慧眼鏡 方框M"
};
const MINIMUM_SINGLE_RENTAL_DAYS = 2;
const STANDALONE_LENS_OPEN_WINDOW_DAYS = 7;
const LOCATION_FEE_WAIVER_MIN_DAYS = 3;
const AVAILABILITY_CACHE_SECONDS = 120;
const AVAILABILITY_CACHE_PROPERTY = "AVAILABILITY_CACHE_JSON";
const STATUS_OPTIONS = ["待定", "已確認", "已取消", "新預約"];
const TELEGRAM_BOT_TOKEN_PROPERTY = "TELEGRAM_BOT_TOKEN";
const TELEGRAM_CHAT_ID_PROPERTY = "TELEGRAM_CHAT_ID";
const TELEGRAM_SEPARATOR = "-------------------------------------------------";
const CONTRACT_SHEET_NAME = "合約明細";
const CONTRACT_MANAGER_SHEET_NAME = "合約操作";
const CONTRACT_FOLDER_NAME = "手機租借合約書";
const CONTRACT_FOLDER_ID_PROPERTY = "CONTRACT_FOLDER_ID";
const CONTRACT_LESSOR_NAME_PROPERTY = "CONTRACT_LESSOR_NAME";
const CONTRACT_LESSOR_PHONE_PROPERTY = "CONTRACT_LESSOR_PHONE";
const CONTRACT_MANAGER_ACTION_KEY_PROPERTY = "CONTRACT_MANAGER_ACTION_KEY";
const CONTRACT_PAGE_WIDTH = 595.28;
const CONTRACT_PAGE_HEIGHT = 841.89;
const CONTRACT_TABLE_WIDTH = 520;
const CONTRACT_LABEL_COLUMN_WIDTH = 170;
const CONTRACT_VALUE_COLUMN_WIDTH = CONTRACT_TABLE_WIDTH - CONTRACT_LABEL_COLUMN_WIDTH;
const CONTRACT_ITEM_NUMBER_WIDTH = 38;
const CONTRACT_ITEM_TEXT_WIDTH = (CONTRACT_TABLE_WIDTH - CONTRACT_ITEM_NUMBER_WIDTH * 2) / 2;
const CONTRACT_INFO_LABEL_WIDTH = 92;
const CONTRACT_INFO_VALUE_WIDTH = 168;
const CONTRACT_BODY_FONT_SIZE = 8;
const CONTRACT_TABLE_FONT_SIZE = 8;
const CONTRACT_SECTION_FONT_SIZE = 10;
const TELEGRAM_ITEM_CONFIGS = {
  [ITEM_PHONE]: {
    title: "[單租] vivo X300 Ultra",
    detail: "vivo X300 Ultra 12/256GB",
    daily: 700,
    discountedDaily: 600,
    discountMinDays: 3
  },
  [ITEM_LENS]: {
    title: "[單租] G2 Ultra 增距鏡",
    offerTitle: "[優惠] G2 Ultra 增距鏡",
    detail: "G2 Ultra 增距鏡 400mm",
    daily: 300,
    discountedDaily: 250,
    addOnDaily: 200,
    discountMinDays: 3
  },
  [ITEM_LENS_200]: {
    title: "[單租] G2 增距鏡",
    offerTitle: "[優惠] G2 增距鏡",
    detail: "G2 增距鏡 200mm",
    daily: 300,
    discountedDaily: 250,
    addOnDaily: 200,
    discountMinDays: 3
  },
  [ITEM_RAYBAN]: {
    title: "[單租] Ray-Ban Meta 智慧眼鏡",
    offerTitle: "[優惠] Ray-Ban Meta 智慧眼鏡",
    detail: "Ray-Ban Meta 智慧眼鏡",
    daily: 200,
    discountedDaily: 150,
    addOnDaily: 100,
    discountMinDays: 3
  }
};
const TELEGRAM_COMBO_CONFIGS = {
  [ITEM_LENS]: {
    title: "[組合] vivo X300 Ultra + G2 Ultra 增距鏡",
    daily: 900,
    discountedDaily: 750,
    discountMinDays: 3,
    details: [
      "vivo X300 Ultra 12/256GB",
      "G2 Ultra 增距鏡 400mm",
      LENS_CASE_LABEL
    ]
  },
  [ITEM_LENS_200]: {
    title: "[組合] vivo X300 Ultra + G2 增距鏡",
    daily: 900,
    discountedDaily: 750,
    discountMinDays: 3,
    details: [
      "vivo X300 Ultra 12/256GB",
      "G2 增距鏡 200mm",
      LENS_CASE_LABEL
    ]
  }
};

const HEADERS = [
  "建立時間",
  "狀態",
  "預約編號",
  "姓名",
  "電話",
  "thread 帳號",
  "租借物品",
  "租借開始日期",
  "租借結束日期",
  "租借天數",
  "租借日期",
  "每日租金",
  "預估租金",
  "押金方式",
  "押金",
  "取機地點",
  "取機加價",
  "還機地點",
  "還機加價",
  "地點加價",
  "物品 ID",
  "容量",
  "手機型號",
  "來源網址",
  "備註"
];

const HIDDEN_HEADERS = [
  "物品 ID",
  "容量",
  "手機型號",
  "來源網址",
  "備註"
];

const CONTRACT_HEADERS = [
  "預約編號",
  "合約狀態",
  "出租人姓名",
  "出租人電話",
  "承租人姓名",
  "承租人電話",
  "租借開始時間",
  "租借結束時間",
  "取機地點",
  "還機地點",
  "租借設備清單",
  "預估租金",
  "押金",
  "押金方式",
  "已付定金",
  "剩餘款項",
  "合約文件",
  "合約PDF",
  "合約產生時間",
  "簽名連結",
  "簽名狀態",
  "簽名檔案",
  "簽署完成PDF",
  "簽名時間",
  "簽名金鑰"
];

const CONTRACT_MANAGER_ACTIONS = {
  7: "prepare",
  8: "generate",
  9: "repairSignedPdfs",
  10: "repairUnsignedEquipment"
};

function onOpen() {
  addPhoneRentalMenu_();
}

function onSpreadsheetOpen_() {
  try {
    getContractManagerSheet_();
  } catch (error) {
    Logger.log(`Unable to update contract manager sheet: ${error.message}`);
  }
  addPhoneRentalMenu_();
}

function installPhoneRentalManager() {
  const spreadsheet = SpreadsheetApp.openById(FALLBACK_SPREADSHEET_ID);
  getContractManagerSheet_({ forceFormat: true });
  getContractSheet_();

  const triggerMessage = installPhoneRentalManagerTriggers_(spreadsheet);

  return `已建立合約管理表，${triggerMessage}：${spreadsheet.getUrl()}`;
}

function installPhoneRentalManagerTriggers_(spreadsheet) {
  try {
    ScriptApp.getProjectTriggers().forEach((trigger) => {
      if (trigger.getHandlerFunction() === "onSpreadsheetOpen_" || trigger.getHandlerFunction() === "onContractManagerEdit_") {
        ScriptApp.deleteTrigger(trigger);
      }
    });
  } catch (error) {
    Logger.log(`Unable to clear existing phone rental triggers: ${error.message}`);
  }

  ScriptApp.newTrigger("onSpreadsheetOpen_")
    .forSpreadsheet(spreadsheet)
    .onOpen()
    .create();

  ScriptApp.newTrigger("onContractManagerEdit_")
    .forSpreadsheet(spreadsheet)
    .onEdit()
    .create();

  return "已安裝管理選單與勾選操作";
}

function onContractManagerEdit_(e) {
  if (!e || !e.range) {
    return;
  }

  const range = e.range;
  const sheet = range.getSheet();

  if (sheet.getName() === SHEET_NAME) {
    clearAvailabilityCache_();
    return;
  }

  if (
    text_(e.value).toUpperCase() !== "TRUE" ||
    sheet.getName() !== CONTRACT_MANAGER_SHEET_NAME ||
    range.getColumn() !== 2
  ) {
    return;
  }

  const action = CONTRACT_MANAGER_ACTIONS[range.getRow()];

  if (!action) {
    return;
  }

  try {
    range.setValue(false);

    let message = "";

    if (action === "prepare") {
      message = prepareContractDetailFromManager_();
    }

    if (action === "generate") {
      message = generateContractFromManager_();
    }

    if (action === "repairSignedPdfs") {
      message = repairSignedContractPdfs_();
    }

    if (action === "repairUnsignedEquipment") {
      message = repairUnsignedContractEquipmentFromManager_();
    }

    writeContractManagerStatus_(message);
  } catch (error) {
    range.setValue(false);
    writeContractManagerStatus_(`錯誤：${error.message}`);
    throw error;
  }
}

function addPhoneRentalMenu_() {
  try {
    SpreadsheetApp.getUi()
    .createMenu("手機租借管理")
    .addItem("整理預約表", "repairReservationSheet")
    .addSeparator()
    .addItem("建立/更新合約明細", "prepareContractDetail")
    .addItem("產生合約書", "generateContractFromSelectedRow")
    .addItem("修復未簽署合約的設備表格", "repairSelectedUnsignedContractEquipmentTable")
    .addItem("修復已簽署PDF", "repairSignedContractPdfs")
    .addToUi();
  } catch (error) {
    Logger.log(`Unable to add phone rental menu: ${error.message}`);
  }
}

function doGet(e) {
  const params = (e && e.parameter) || {};

  if (params.action === "contractManager") {
    return handleContractManagerWebAction_(params);
  }

  if (params.action === "sign") {
    return handleSignaturePage_(params);
  }

  if (params.action === "signatureData") {
    return handleSignatureData_(params);
  }

  if (params.action === "nextReservationId") {
    return output_(
      {
        ok: true,
        reservationId: getNextReservationIdForPhone_(params.phone)
      },
      params.callback
    );
  }

  if (params.action === "availability") {
    const requestedItemIds = getRequestedItemIds_(params);
    const availability = getCachedAvailabilityByDate_(requestedItemIds);

    return output_(
      {
        ok: true,
        unavailableDates: Object.keys(availability.bookedItemsByDate).sort(),
        unavailableItemsByDate: availability.bookedItemsByDate,
        pendingDates: Object.keys(availability.pendingReservationsByDate).sort(),
        pendingReservationsByDate: availability.pendingReservationsByDate,
        requestedItems: requestedItemIds,
        generatedAt: new Date().toISOString()
      },
      params.callback
    );
  }

  const spreadsheet = getReservationSpreadsheet_();

  return output_(
    {
      ok: true,
      service: "phone-rental-reservation",
      message: "Google Apps Script is ready.",
      spreadsheetUrl: spreadsheet.getUrl()
    },
    params.callback
  );
}

function doPost(e) {
  const data = (e && e.parameter) || {};

  if (data.action === "submitSignature") {
    return json_(submitSignature(data));
  }

  const lock = LockService.getScriptLock();

  if (!lock.tryLock(5000)) {
    return json_({ ok: false, error: "系統忙碌中，請稍後再試。" });
  }

  try {
    if (data.companyWebsite) {
      return json_({ ok: true, skipped: true });
    }

    const requestedDates = getRequestedDates_(data);
    const requestedItemIds = getRequestedItemIds_(data);
    validate_(data, requestedDates, requestedItemIds);

    const sheet = getReservationSheet_({ skipFormat: true });
    const headers = ensureHeaders_(sheet, { skipFormat: true });
    const bookedDates = getBookedDateSet_(requestedItemIds, sheet, headers);
    const conflicts = requestedDates.filter((date) => bookedDates[date]);

    if (conflicts.length) {
      throw new Error(`日期已滿：${conflicts.join(", ")}`);
    }

    const reservationId = getNextReservationIdForPhone_(data.phone, sheet, headers);
    const phoneStand = text_(data.phoneStand) === "需要" ? "需要" : "不需要";
    const rowData = {
      "建立時間": new Date(),
      "狀態": "待定",
      "預約編號": reservationId,
      "姓名": text_(data.customerName),
      "電話": text_(data.phone),
      "thread 帳號": text_(data.threadAccount || data.lineId),
      [PHONE_STAND_HEADER]: phoneStand,
      "租借物品": text_(data.itemNames || data.rentalPackage || data.modelName),
      "租借開始日期": requestedDates[0],
      "租借結束日期": requestedDates[requestedDates.length - 1],
      "租借天數": requestedDates.length,
      "租借日期": requestedDates.join(", "),
      "每日租金": number_(data.dailyPrice),
      "預估租金": number_(data.rentalTotal),
      "押金方式": text_(data.depositOption),
      "押金": number_(data.deposit),
      "取機地點": text_(data.pickupLocation),
      "取機加價": text_(data.pickupFeeLabel || data.pickupFee),
      "還機地點": text_(data.dropoffLocation),
      "還機加價": text_(data.dropoffFeeLabel || data.dropoffFee),
      "地點加價": number_(data.locationFee),
      "物品 ID": requestedItemIds.join(", "),
      "容量": text_(data.storage),
      "手機型號": text_(data.modelName || data.model),
      "來源網址": text_(data.pageUrl),
      "備註": text_(data.notes)
    };

    appendReservationRow_(sheet, headers, rowData);
    clearAvailabilityCache_();
    notifyTelegramReservation_(rowData, requestedDates, data.concertName);

    return json_({ ok: true, reservationId });
  } catch (error) {
    return json_({ ok: false, error: error.message });
  } finally {
    lock.releaseLock();
  }
}

function getReservationSheet_(options) {
  const skipFormat = Boolean(options && options.skipFormat);
  const spreadsheet = getReservationSpreadsheet_();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (skipFormat) {
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    return sheet;
  }

  ensureHeaders_(sheet);
  return sheet;
}

function ensureHeaders_(sheet, options) {
  const skipFormat = Boolean(options && options.skipFormat);

  if (sheet.getLastRow() === 0) {
    const headers = HEADERS.concat(RESERVATION_OPTIONAL_HEADERS);
    sheet.appendRow(headers);

    if (!skipFormat) {
      formatReservationSheet_(sheet, headers);
    }

    return headers;
  }

  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastColumn).getDisplayValues()[0].map(canonicalHeader_);
  const nextHeaders = buildOrderedHeaders_(headers);

  const rebuilt = !sameHeaders_(headers, nextHeaders);

  if (rebuilt) {
    rebuildSheet_(sheet, headers, nextHeaders);
  }

  const completeHeaders = appendOptionalReservationHeaders_(sheet, nextHeaders);

  if (!skipFormat || rebuilt) {
    formatReservationSheet_(sheet, completeHeaders);
  }

  return completeHeaders;
}

function appendOptionalReservationHeaders_(sheet, headers) {
  const missing = RESERVATION_OPTIONAL_HEADERS.filter((header) => headers.indexOf(header) === -1);

  if (!missing.length) {
    return headers;
  }

  ensureSheetSize_(sheet, 1, headers.length + missing.length);
  sheet.getRange(1, headers.length + 1, 1, missing.length).setValues([missing]);
  return headers.concat(missing);
}

function buildOrderedHeaders_(currentHeaders) {
  const seen = {};
  const extras = [];

  HEADERS.forEach((header) => {
    seen[header] = true;
  });

  currentHeaders.forEach((header) => {
    if (header && !seen[header]) {
      seen[header] = true;
      extras.push(header);
    }
  });

  return HEADERS.concat(extras);
}

function sameHeaders_(currentHeaders, nextHeaders) {
  if (currentHeaders.length !== nextHeaders.length) {
    return false;
  }

  return currentHeaders.every((header, index) => header === nextHeaders[index]);
}

function rebuildSheet_(sheet, currentHeaders, nextHeaders) {
  const lastRow = sheet.getLastRow();
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const values = sheet.getRange(1, 1, lastRow, lastColumn).getDisplayValues();
  const nextValues = [nextHeaders];

  values.slice(1).forEach((row) => {
    const rowData = {};

    currentHeaders.forEach((header, index) => {
      if (!header) {
        return;
      }

      const value = row[index];

      if (rowData[header] === undefined || rowData[header] === "") {
        rowData[header] = value;
      }
    });

    repairReservationRow_(rowData);
    nextValues.push(nextHeaders.map((header) => valueOrBlank_(rowData, header)));
  });

  sheet.clearContents();
  sheet.getRange(1, 1, nextValues.length, nextHeaders.length).setValues(nextValues);
}

function repairReservationRow_(rowData) {
  const rentalDays = getRentalDaysFromRowData_(rowData);
  const pickupFee = getLocationFeeInfo_(rowData["取機地點"], rentalDays);
  const dropoffFee = getLocationFeeInfo_(rowData["還機地點"], rentalDays);

  if (isBlankOrSheetError_(rowData["取機加價"])) {
    rowData["取機加價"] = pickupFee.label;
  }

  if (isBlankOrSheetError_(rowData["還機加價"])) {
    rowData["還機加價"] = dropoffFee.label;
  }

  if (isBlankOrSheetError_(rowData["地點加價"])) {
    rowData["地點加價"] = pickupFee.amount + dropoffFee.amount;
  }

  if (!rowData["狀態"]) {
    rowData["狀態"] = "待定";
  }
}

function appendReservationRow_(sheet, headers, rowData) {
  const nextRow = Math.max(sheet.getLastRow() + 1, 2);

  if (nextRow > sheet.getMaxRows()) {
    sheet.insertRowsAfter(sheet.getMaxRows(), nextRow - sheet.getMaxRows());
  }

  applyRowFormats_(sheet, headers, nextRow);
  sheet.getRange(nextRow, 1, 1, headers.length).setValues([
    headers.map((header) => valueOrBlank_(rowData, header))
  ]);
}

function getNextReservationIdForPhone_(phone, sheet, headers) {
  const reservationSheet = sheet || getReservationSheet_({ skipFormat: true });
  const reservationHeaders = headers || ensureHeaders_(reservationSheet, { skipFormat: true });
  const base = getReservationIdBaseForPhone_(phone);
  const maxSequence = getMaxReservationSequenceForBase_(reservationSheet, reservationHeaders, base);
  return `${base}${String(maxSequence + 1).padStart(2, "0")}`;
}

function getReservationIdBaseForPhone_(phone) {
  const suffix = plainText_(phone).replace(/\D/g, "").slice(-5).padStart(5, "0");
  return `G${suffix}`;
}

function getMaxReservationSequenceForBase_(sheet, headers, base) {
  const reservationIdColumn = getHeaderColumn_(headers, "預約編號");
  const lastRow = sheet.getLastRow();

  if (!reservationIdColumn || lastRow < 2) {
    return 0;
  }

  return sheet.getRange(2, reservationIdColumn, lastRow - 1, 1)
    .getDisplayValues()
    .reduce((maxSequence, row) => {
      const reservationId = plainText_(row[0]).replace(/^'/, "");

      if (reservationId === base) {
        return Math.max(maxSequence, 1);
      }

      if (reservationId.indexOf(base) !== 0) {
        return maxSequence;
      }

      const sequenceText = reservationId.slice(base.length);

      if (!/^\d{2}$/.test(sequenceText)) {
        return maxSequence;
      }

      return Math.max(maxSequence, number_(sequenceText));
    }, 0);
}

function getRentalDaysFromRowData_(rowData) {
  const days = number_(rowData["租借天數"]);

  if (days) {
    return days;
  }

  return normalizeDateList_(text_(rowData["租借日期"]).split(/[,，\s]+/)).length;
}

function getLocationFeeInfo_(location, rentalDays) {
  const locationText = text_(location);
  const isWaived = rentalDays >= LOCATION_FEE_WAIVER_MIN_DAYS;
  let amount = 0;

  if (/小巨蛋/.test(locationText)) {
    amount = isWaived ? 0 : 100;
  }

  if (/大巨蛋/.test(locationText)) {
    amount = isWaived ? 0 : 150;
  }

  return {
    amount,
    label: `+ ${amount} 元`
  };
}

function isBlankOrSheetError_(value) {
  return !text_(value) || /^#(ERROR|VALUE|REF|NAME|N\/A|DIV\/0)!?$/i.test(text_(value));
}

function formatReservationSheet_(sheet, headers) {
  const lastRow = Math.max(sheet.getLastRow(), 1);
  const lastColumn = headers.length;

  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(3);
  sheet.getRange(1, 1, 1, lastColumn)
    .setBackground("#0f766e")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");
  sheet.getRange(1, 1, lastRow, lastColumn)
    .setVerticalAlignment("middle")
    .setWrap(true);

  applyColumnFormats_(sheet, headers);
  repairPhoneColumn_(sheet, headers);
  repairGeneratedFeeColumns_(sheet, headers);
  applyStatusValidation_(sheet, headers);
  applyColumnWidths_(sheet, headers);
  applyHiddenColumns_(sheet, headers);
}

function applyColumnFormats_(sheet, headers) {
  const maxRows = Math.max(sheet.getMaxRows() - 1, 1);
  const dateHeaders = getDateFormatHeaders_();
  const textHeaders = getTextFormatHeaders_();

  dateHeaders.forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(2, column, maxRows, 1).setNumberFormat("yyyy-mm-dd hh:mm");
    }
  });

  textHeaders.forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(2, column, maxRows, 1).setNumberFormat("@");
    }
  });
}

function applyRowFormats_(sheet, headers, row) {
  const dateHeaders = toSet_(getDateFormatHeaders_());
  const textHeaders = toSet_(getTextFormatHeaders_());
  const formats = headers.map((header) => {
    if (dateHeaders[header]) {
      return "yyyy-mm-dd hh:mm";
    }

    if (textHeaders[header]) {
      return "@";
    }

    return "General";
  });

  sheet.getRange(row, 1, 1, headers.length).setNumberFormats([formats]);
}

function repairPhoneColumn_(sheet, headers) {
  const dataRows = sheet.getLastRow() - 1;

  if (dataRows < 1) {
    return;
  }

  getPhoneTextHeaders_().forEach((header) => {
    const phoneColumn = getHeaderColumn_(headers, header);

    if (!phoneColumn) {
      return;
    }

    const range = sheet.getRange(2, phoneColumn, dataRows, 1);
    const values = range.getDisplayValues();
    let hasChanges = false;
    const nextValues = values.map(([value]) => {
      const normalized = normalizePhoneForSheet_(value);

      if (normalized !== value) {
        hasChanges = true;
      }

      return [normalized];
    });

    range.setNumberFormat("@");

    if (hasChanges) {
      range.setValues(nextValues);
    }
  });
}

function normalizePhoneForSheet_(value) {
  const visibleValue = plainText_(value).replace(/^'/, "");
  const digits = visibleValue.replace(/\D/g, "");

  if (/^09\d{8}$/.test(digits)) {
    return digits;
  }

  if (/^9\d{8}$/.test(digits)) {
    return `0${digits}`;
  }

  return visibleValue;
}

function repairGeneratedFeeColumns_(sheet, headers) {
  const dataRows = sheet.getLastRow() - 1;

  if (dataRows < 1) {
    return;
  }

  ["取機加價", "還機加價"].forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (!column) {
      return;
    }

    const range = sheet.getRange(2, column, dataRows, 1);
    const values = range.getDisplayValues();
    let hasChanges = false;
    const nextValues = values.map(([value]) => {
      const cleaned = formatTelegramText_(value);

      if (cleaned !== value) {
        hasChanges = true;
      }

      return [cleaned];
    });

    range.setNumberFormat("@");

    if (hasChanges) {
      range.setValues(nextValues);
    }
  });
}

function getDateFormatHeaders_() {
  return ["建立時間", "租借開始日期", "租借結束日期"];
}

function getTextFormatHeaders_() {
  return ["預約編號", "電話", "出租人電話", "承租人電話", "thread 帳號", "取機加價", "還機加價", "押金方式", "租借日期", "物品 ID"];
}

function getPhoneTextHeaders_() {
  return ["電話", "出租人電話", "承租人電話"];
}

function applyStatusValidation_(sheet, headers) {
  const statusColumn = getHeaderColumn_(headers, "狀態");

  if (!statusColumn) {
    return;
  }

  const range = sheet.getRange(2, statusColumn, Math.max(sheet.getMaxRows() - 1, 1), 1);
  const validation = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(false)
    .build();

  range.setDataValidation(validation);
  sheet.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("待定")
      .setBackground("#fef3c7")
      .setFontColor("#92400e")
      .setRanges([range])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("新預約")
      .setBackground("#fef3c7")
      .setFontColor("#92400e")
      .setRanges([range])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("已確認")
      .setBackground("#dcfce7")
      .setFontColor("#166534")
      .setRanges([range])
      .build(),
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("已取消")
      .setBackground("#fee2e2")
      .setFontColor("#991b1b")
      .setRanges([range])
      .build()
  ]);
}

function applyColumnWidths_(sheet, headers) {
  const widths = {
    "建立時間": 145,
    "狀態": 90,
    "預約編號": 150,
    "姓名": 90,
    "電話": 120,
    "thread 帳號": 130,
    [PHONE_STAND_HEADER]: 100,
    "租借物品": 320,
    "租借開始日期": 115,
    "租借結束日期": 115,
    "租借天數": 80,
    "租借日期": 260,
    "每日租金": 90,
    "預估租金": 95,
    "押金方式": 170,
    "押金": 90,
    "取機地點": 120,
    "取機加價": 90,
    "還機地點": 120,
    "還機加價": 90,
    "地點加價": 90
  };

  headers.forEach((header, index) => {
    sheet.setColumnWidth(index + 1, widths[header] || 120);
  });
}

function applyHiddenColumns_(sheet, headers) {
  sheet.showColumns(1, headers.length);

  HIDDEN_HEADERS.forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.hideColumns(column);
    }
  });
}

function getHeaderColumn_(headers, header) {
  const index = headers.indexOf(header);
  return index === -1 ? 0 : index + 1;
}

function getReservationSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  const storedSpreadsheetId = properties.getProperty("SPREADSHEET_ID");
  const spreadsheetId = storedSpreadsheetId || FALLBACK_SPREADSHEET_ID;

  if (spreadsheetId) {
    try {
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);

      if (storedSpreadsheetId !== spreadsheet.getId()) {
        properties.setProperty("SPREADSHEET_ID", spreadsheet.getId());
      }

      return spreadsheet;
    } catch (error) {
      if (spreadsheetId !== FALLBACK_SPREADSHEET_ID && FALLBACK_SPREADSHEET_ID) {
        const spreadsheet = SpreadsheetApp.openById(FALLBACK_SPREADSHEET_ID);
        properties.setProperty("SPREADSHEET_ID", spreadsheet.getId());
        return spreadsheet;
      }

      properties.deleteProperty("SPREADSHEET_ID");
    }
  }

  const spreadsheet = SpreadsheetApp.create(SPREADSHEET_NAME);
  properties.setProperty("SPREADSHEET_ID", spreadsheet.getId());
  return spreadsheet;
}

function notifyTelegramReservation_(rowData, requestedDates, concertName) {
  const telegramConfig = getTelegramConfig_();

  if (!telegramConfig.botToken || !telegramConfig.chatIds.length) {
    return;
  }

  const message = buildTelegramReservationMessage_(rowData, requestedDates, concertName);

  telegramConfig.chatIds.forEach((chatId) => {
    try {
      sendTelegramMessage_(telegramConfig.botToken, chatId, message);
    } catch (error) {
      console.error(`Telegram notification failed for chat ${chatId}: ${error.message}`);
    }
  });
}

function getTelegramConfig_() {
  const properties = PropertiesService.getScriptProperties();
  const botToken = plainText_(properties.getProperty(TELEGRAM_BOT_TOKEN_PROPERTY));
  const chatIds = plainText_(properties.getProperty(TELEGRAM_CHAT_ID_PROPERTY))
    .split(/[,，\s]+/)
    .filter(Boolean);

  return { botToken, chatIds };
}

function buildTelegramReservationMessage_(rowData, requestedDates, concertName) {
  const itemIds = normalizeItemIds_(rowData["物品 ID"]);
  const rentalPackageText = rowData["租借物品"];
  const rentalLines = getTelegramRentalLines_(itemIds, requestedDates, rentalPackageText);
  const details = getTelegramDetailItems_(itemIds, rentalPackageText, rowData[PHONE_STAND_HEADER]);
  const hasDiscount = rentalLines.some((line) => line.hasDiscount);
  const period = formatTelegramCompactPeriod_(requestedDates);
  const discountLabel = hasDiscount ? " ｜ 已套用連租優惠" : "";
  const lines = [
    `收到新預約 ${formatTelegramCreatedAt_(rowData["建立時間"])}`,
    TELEGRAM_SEPARATOR,
    `要使用的演唱會：${formatTelegramText_(concertName).replace(/\s+/g, " ") || "未填寫"}`,
    `姓名：${rowData["姓名"]}`,
    `電話：${rowData["電話"]}`,
    `thread帳號：${rowData["thread 帳號"]}`,
    `手機支架：${rowData[PHONE_STAND_HEADER] || "不需要"}`,
    TELEGRAM_SEPARATOR,
    `總租金 ${formatTelegramAmount_(rowData["預估租金"])} 元`,
    `已選 ${requestedDates.length} 日 ｜ ${period}${discountLabel}`,
    TELEGRAM_SEPARATOR,
    `取機時間：${formatTelegramPickupDateTime_(requestedDates)}`,
    `取機地點：${formatTelegramText_(rowData["取機地點"])} ｜ ${formatTelegramFeeLabel_(rowData["取機加價"])}`,
    `還機時間：${formatTelegramReturnDateTime_(requestedDates)}`,
    `還機地點：${formatTelegramText_(rowData["還機地點"])} ｜ ${formatTelegramFeeLabel_(rowData["還機加價"])}`,
    TELEGRAM_SEPARATOR,
    formatTelegramRentalLines_(rentalLines),
    TELEGRAM_SEPARATOR,
    formatTelegramDetailLines_(details)
  ];

  return lines.join("\n");
}

function getTelegramRentalLines_(itemIds, dates, rentalPackageText) {
  const itemSet = toSet_(itemIds || []);
  const lines = [];
  const lensItemIds = getSelectedLensItemIds_(itemSet);
  const comboLensItemId = getSelectedComboLensItemId_(itemSet, rentalPackageText);
  const hasBaseItem = itemSet[ITEM_PHONE] || lensItemIds.length;

  if (comboLensItemId) {
    lines.push(buildTelegramRentalLine_(TELEGRAM_COMBO_CONFIGS[comboLensItemId], dates));
    lensItemIds
      .filter((itemId) => itemId !== comboLensItemId)
      .forEach((itemId) => {
        const lensConfig = TELEGRAM_ITEM_CONFIGS[itemId];
        lines.push(buildTelegramRentalLine_(
          {
            title: lensConfig.offerTitle,
            daily: lensConfig.addOnDaily,
            discountedDaily: lensConfig.addOnDaily,
            discountMinDays: lensConfig.discountMinDays,
            isAddOnOffer: true
          },
          dates
        ));
      });
  } else {
    [ITEM_PHONE, ITEM_LENS, ITEM_LENS_200].forEach((itemId) => {
      if (itemSet[itemId]) {
        lines.push(buildTelegramRentalLine_(TELEGRAM_ITEM_CONFIGS[itemId], dates));
      }
    });
  }

  if (itemSet[ITEM_RAYBAN]) {
    const raybanConfig = TELEGRAM_ITEM_CONFIGS[ITEM_RAYBAN];
    lines.push(buildTelegramRentalLine_(
      {
        title: hasBaseItem ? raybanConfig.offerTitle : raybanConfig.title,
        daily: hasBaseItem ? raybanConfig.addOnDaily : raybanConfig.daily,
        discountedDaily: hasBaseItem ? raybanConfig.addOnDaily : raybanConfig.discountedDaily,
        discountMinDays: raybanConfig.discountMinDays,
        isAddOnOffer: hasBaseItem
      },
      dates
    ));
  }

  return lines;
}

function buildTelegramRentalLine_(config, dates) {
  const hasDiscount = hasTelegramRentalDiscount_(dates, config);
  const dailyRate = hasDiscount ? config.discountedDaily : config.daily;

  return {
    title: config.title,
    dailyRate,
    total: dailyRate * dates.length,
    hasDiscount
  };
}

function hasTelegramRentalDiscount_(dates, config) {
  if (config.isAddOnOffer) {
    return false;
  }

  return dates.length >= config.discountMinDays && areConsecutiveDates_(dates);
}

function formatTelegramRentalLines_(rentalLines) {
  return rentalLines.map((line) => [
    line.title,
    `${formatTelegramAmount_(line.dailyRate)} 元 / 日 ｜ 共 ${formatTelegramAmount_(line.total)} 元`
  ].join("\n")).join("\n");
}

function getTelegramDetailItems_(itemIds, rentalPackageText, phoneStand) {
  const itemSet = toSet_(itemIds || []);
  const details = [];
  const lensItemIds = getSelectedLensItemIds_(itemSet);
  const comboLensItemId = getSelectedComboLensItemId_(itemSet, rentalPackageText);

  if (comboLensItemId) {
    TELEGRAM_COMBO_CONFIGS[comboLensItemId].details.forEach((detail) => details.push(detail));
    lensItemIds
      .filter((itemId) => itemId !== comboLensItemId)
      .forEach((itemId) => details.push(TELEGRAM_ITEM_CONFIGS[itemId].detail));
  } else {
    [ITEM_PHONE, ITEM_LENS, ITEM_LENS_200].forEach((itemId) => {
      if (itemSet[itemId]) {
        details.push(TELEGRAM_ITEM_CONFIGS[itemId].detail);
      }
    });
  }

  if (itemSet[ITEM_RAYBAN]) {
    details.push(TELEGRAM_ITEM_CONFIGS[ITEM_RAYBAN].detail);
  }

  if (lensItemIds.length && details.indexOf(LENS_CASE_LABEL) === -1) {
    details.push(LENS_CASE_LABEL);
  }

  if (text_(phoneStand) === "需要") {
    details.push(PHONE_STAND_LABEL);
  }

  return details;
}

function getSelectedLensItemIds_(itemSet) {
  return [ITEM_LENS, ITEM_LENS_200].filter((itemId) => itemSet[itemId]);
}

function getSelectedComboLensItemId_(itemSet, rentalPackageText) {
  if (!itemSet[ITEM_PHONE]) {
    return "";
  }

  const lensItemIds = getSelectedLensItemIds_(itemSet);

  if (lensItemIds.length === 1) {
    return lensItemIds[0];
  }

  const packageText = text_(rentalPackageText);

  if (/\[組合\][^\[]*G2 Ultra 增距鏡/i.test(packageText)) {
    return ITEM_LENS;
  }

  if (/\[組合\][^\[]*G2 增距鏡/i.test(packageText)) {
    return ITEM_LENS_200;
  }

  return "";
}

function formatTelegramDetailLines_(details) {
  return details.map((detail, index) => `${index + 1}. ${detail}`).join("\n");
}

function formatTelegramCreatedAt_(value) {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm");
  }

  return Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm");
}

function formatTelegramCompactPeriod_(dates) {
  if (!dates || !dates.length) {
    return "";
  }

  return `${formatMonthDay_(dates[0])}-${formatMonthDay_(dates[dates.length - 1])}`;
}

function formatTelegramPickupDateTime_(dates) {
  return dates && dates.length ? `${formatMonthDay_(dates[0])} 中午12點後` : "";
}

function formatTelegramReturnDateTime_(dates) {
  if (!dates || !dates.length) {
    return "";
  }

  return `${formatMonthDay_(addDaysToDateString_(dates[dates.length - 1], 1))} 中午12點前`;
}

function areConsecutiveDates_(dates) {
  return dates.every((date, index) => {
    if (index === 0) {
      return true;
    }

    const previousDate = new Date(`${dates[index - 1]}T00:00:00`);
    const currentDate = new Date(`${date}T00:00:00`);
    return (currentDate - previousDate) / 86400000 === 1;
  });
}

function addDaysToDateString_(value, days) {
  const normalized = normalizeDateValue_(value);
  const date = new Date(`${normalized}T00:00:00`);
  date.setDate(date.getDate() + days);
  return formatDate_(date);
}

function formatMonthDay_(value) {
  return normalizeDateValue_(value).slice(5).replace("-", "/");
}

function formatTelegramAmount_(value) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? String(Math.round(numberValue)) : plainText_(value);
}

function formatTelegramFeeLabel_(value) {
  const cleanValue = formatTelegramText_(value);
  const amountMatch = cleanValue.match(/-?\d+/);

  if (!amountMatch) {
    return cleanValue;
  }

  return `+ ${Math.max(Number(amountMatch[0]), 0)} 元`;
}

function formatTelegramText_(value) {
  return plainText_(value).replace(/^'(?=[=+\-@])/, "");
}

function sendTelegramMessage_(botToken, chatId, message) {
  const response = UrlFetchApp.fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true
    }),
    muteHttpExceptions: true
  });
  const responseCode = response.getResponseCode();

  if (responseCode < 200 || responseCode >= 300) {
    throw new Error(`Telegram API returned ${responseCode}: ${response.getContentText()}`);
  }
}

function testTelegramNotification() {
  const telegramConfig = getTelegramConfig_();

  if (!telegramConfig.botToken || !telegramConfig.chatIds.length) {
    throw new Error(`請先在指令碼屬性設定 ${TELEGRAM_BOT_TOKEN_PROPERTY} 與 ${TELEGRAM_CHAT_ID_PROPERTY}。`);
  }

  telegramConfig.chatIds.forEach((chatId) => {
    sendTelegramMessage_(telegramConfig.botToken, chatId, "手機租借預約 Telegram 通知測試成功。");
  });
}

function logTelegramUpdates() {
  const telegramConfig = getTelegramConfig_();

  if (!telegramConfig.botToken) {
    throw new Error(`請先在指令碼屬性設定 ${TELEGRAM_BOT_TOKEN_PROPERTY}。`);
  }

  const response = UrlFetchApp.fetch(`https://api.telegram.org/bot${telegramConfig.botToken}/getUpdates`, {
    muteHttpExceptions: true
  });

  Logger.log(response.getContentText());
}

function repairReservationSheet() {
  const sheet = getReservationSheet_();
  const headers = ensureHeaders_(sheet);
  formatReservationSheet_(sheet, headers);
  return "ok";
}

function prepareContractDetail() {
  try {
    const context = getSelectedReservationContext_();
    const contractSheet = getContractSheet_();
    const contractHeaders = ensureContractHeaders_(contractSheet);
    const detail = buildContractDetailFromReservation_(context.rowData);
    const row = upsertContractDetail_(contractSheet, contractHeaders, detail);

    contractSheet.activate();
    contractSheet.setActiveRange(contractSheet.getRange(row, 1, 1, contractHeaders.length));
    showAlert_(`已建立/更新合約明細。\n請確認「合約明細」第 ${row} 列後，再按「產生合約書」。`);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function generateContractFromSelectedRow() {
  try {
    const context = getSelectedContractContext_();
    const { result, signatureUrl } = generateContractForRow_(context.sheet, context.row);
    showAlert_(`合約書已產生。\n\nGoogle 文件：${result.documentUrl}\nPDF：${result.pdfUrl}\n簽名連結：${signatureUrl}`);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function repairSelectedUnsignedContractEquipmentTable() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet && spreadsheet.getActiveSheet();

    if (!sheet || sheet.getName() !== CONTRACT_SHEET_NAME) {
      throw new Error("請先到「合約明細」選取要修復的資料列。");
    }

    const context = getSelectedRowContext_(sheet);
    const result = repairUnsignedContractEquipmentTable_(sheet, context.row);
    showAlert_(`已保留原檔並建立修正版。\nGoogle 文件：${result.documentUrl}\nPDF：${result.pdfUrl}`);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function markSelectedReservationConfirmed() {
  updateSelectedReservationStatus_("已確認");
}

function markSelectedReservationCanceled() {
  updateSelectedReservationStatus_("已取消");
}

function setupContractManager() {
  const spreadsheet = getReservationSpreadsheet_();
  getContractManagerSheet_({ forceFormat: true });
  getContractSheet_();
  getContractFolder_();
  const triggerMessage = installPhoneRentalManagerTriggers_(spreadsheet);
    showAlert_(`已建立「合約操作」與「合約明細」工作表，${triggerMessage}，也已確認合約資料夾權限。\n\n之後請在「合約操作」填預約編號，再勾選 B7-B10 執行。`);
}

function authorizePhoneRentalPermissions() {
  const spreadsheet = getReservationSpreadsheet_();
  const folder = getContractFolder_();
  const testDocument = DocumentApp.create("手機租借授權測試文件");
  const testDocumentId = testDocument.getId();
  testDocument.getBody().appendParagraph("這份文件只是用來完成 Google 文件授權，會自動移到垃圾桶。");
  testDocument.saveAndClose();
  DriveApp.getFileById(testDocumentId).setTrashed(true);

  showAlert_(`授權確認完成。\n\n試算表：${spreadsheet.getName()}\n合約資料夾：${folder.getName()}\nGoogle 文件權限：已確認`);
}

function prepareContractDetailFromManager() {
  try {
    const message = prepareContractDetailFromManager_();
    showAlert_(message);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function generateContractFromManager() {
  try {
    const message = generateContractFromManager_();
    showAlert_(message);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function repairContractSignatureLinks() {
  try {
    const message = repairContractSignatureLinks_();
    showAlert_(message);
    return message;
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function repairSignedContractPdfs() {
  try {
    const message = repairSignedContractPdfs_();
    showAlert_(message);
    return message;
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function markManagerReservationConfirmed() {
  try {
    const message = updateReservationStatusFromManager_("已確認");
    showAlert_(message);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function markManagerReservationCanceled() {
  try {
    const message = updateReservationStatusFromManager_("已取消");
    showAlert_(message);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function handleContractManagerWebAction_(params) {
  try {
    validateContractManagerActionKey_(params.key);

    const managerAction = text_(params.managerAction);
    let message = "";

    if (managerAction === "prepare") {
      message = prepareContractDetailFromManager_();
    } else if (managerAction === "generate") {
      message = generateContractFromManager_();
    } else if (managerAction === "repairSignedPdfs") {
      message = repairSignedContractPdfs_();
    } else if (managerAction === "repairUnsignedEquipment") {
      message = repairUnsignedContractEquipmentFromManager_();
    } else {
      throw new Error("未知的合約操作。");
    }

    writeContractManagerStatus_(message);
    return html_("合約操作完成", message);
  } catch (error) {
    const message = `錯誤：${error.message}`;
    writeContractManagerStatus_(message);
    return html_("合約操作失敗", message);
  }
}

function handleSignaturePage_(params) {
  try {
    const template = HtmlService.createTemplateFromFile("Signature");
    template.bootstrapJson = JSON.stringify(getSignaturePageData_(params.id, params.token)).replace(/</g, "\\u003c");
    return template.evaluate()
      .setTitle("線上簽名")
      .addMetaTag("viewport", "width=device-width, initial-scale=1");
  } catch (error) {
    return html_("簽名連結無效", error.message);
  }
}

function handleSignatureData_(params) {
  try {
    return output_(
      Object.assign({ ok: true }, getSignaturePageData_(params.id, params.token)),
      params.callback
    );
  } catch (error) {
    return output_(
      {
        ok: false,
        error: error.message
      },
      params.callback
    );
  }
}

function getSignaturePageData_(reservationId, signatureToken) {
  const context = getSignatureContractContext_(reservationId, signatureToken);
  const rowData = context.rowData;
  const signedPdfUrl = ensureSignedContractPdf_(context);

  return {
    reservationId: plainText_(rowData["預約編號"]),
    customerName: plainText_(rowData["承租人姓名"]),
    period: `${plainText_(rowData["租借開始時間"])} 至 ${plainText_(rowData["租借結束時間"])}`,
    contractPdfUrl: plainText_(rowData["合約PDF"]),
    signedPdfUrl,
    signatureStatus: plainText_(rowData["簽名狀態"]) || "待簽署",
    signedAt: plainText_(rowData["簽名時間"]),
    token: text_(signatureToken)
  };
}

function ensureSignedContractPdf_(context) {
  const existingSignedPdfUrl = getContractCellLink_(context.sheet, context.headers, context.row, "簽署完成PDF");

  if (existingSignedPdfUrl) {
    return existingSignedPdfUrl;
  }

  if (!/已簽署/.test(text_(context.rowData["簽名狀態"]))) {
    return "";
  }

  const signatureFileId = getDriveFileIdFromUrl_(context.rowData["簽名檔案"]);

  if (!signatureFileId || !text_(context.rowData["合約文件"])) {
    return "";
  }

  const lock = LockService.getScriptLock();

  if (!lock.tryLock(5000)) {
    return "";
  }

  try {
    const latestSignedPdfUrl = getContractCellLink_(context.sheet, context.headers, context.row, "簽署完成PDF");

    if (latestSignedPdfUrl) {
      return latestSignedPdfUrl;
    }

    const signatureFile = DriveApp.getFileById(signatureFileId);
    const signedAt = parseContractSignedAt_(context.rowData["簽名時間"]);
    const signedPdfFile = createSignedContractPdf_(context.rowData, signatureFile, signedAt);
    writeSignedPdfLink_(context.sheet, context.headers, context.row, signedPdfFile.getUrl());
    formatContractSheet_(context.sheet, context.headers);
    return signedPdfFile.getUrl();
  } finally {
    lock.releaseLock();
  }
}

function submitSignature(payload) {
  const lock = LockService.getScriptLock();

  if (!lock.tryLock(5000)) {
    return { ok: false, error: "系統忙碌中，請稍後再試。" };
  }

  try {
    const data = payload || {};
    const context = getSignatureContractContext_(data.reservationId, data.token);
    const signatureDataUrl = plainText_(data.signatureDataUrl);
    const signatureMatch = signatureDataUrl.match(/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/);

    if (!signatureMatch) {
      throw new Error("簽名資料格式不正確，請重新簽名後送出。");
    }

    if (signatureMatch[1].length < 1200) {
      throw new Error("簽名太短或沒有簽到，請重新簽名。");
    }

    const signedAt = new Date();
    const reservationId = plainText_(context.rowData["預約編號"]);
    const customerName = plainText_(context.rowData["承租人姓名"]) || "承租人";
    const timestamp = Utilities.formatDate(signedAt, Session.getScriptTimeZone(), "yyyyMMdd-HHmmss");
    const filename = sanitizeFilename_(`${reservationId} ${customerName} 線上簽名 ${timestamp}.png`);
    const blob = Utilities.newBlob(Utilities.base64Decode(signatureMatch[1]), "image/png", filename);
    const signatureFile = getContractFolder_().createFile(blob);

    writeSignatureResult_(context.sheet, context.headers, context.row, signatureFile.getUrl(), signedAt, "");

    return {
      ok: true,
      message: "簽名已送出，請回到對話視窗通知店家。",
      signedAt: Utilities.formatDate(signedAt, Session.getScriptTimeZone(), "yyyy/MM/dd HH:mm"),
      fileUrl: signatureFile.getUrl(),
      signedPdfUrl: ""
    };
  } catch (error) {
    return { ok: false, error: error.message };
  } finally {
    lock.releaseLock();
  }
}

function getSignatureContractContext_(reservationId, signatureToken) {
  const targetId = text_(reservationId);
  const targetToken = text_(signatureToken);

  if (!targetId || !targetToken) {
    throw new Error("簽名連結缺少必要資訊，請向店家索取新的簽名連結。");
  }

  const sheet = getReservationSpreadsheet_().getSheetByName(CONTRACT_SHEET_NAME);

  if (!sheet) {
    throw new Error("找不到合約明細，請向店家確認合約是否已建立。");
  }

  const headers = getSheetHeaders_(sheet);
  const row = findRowByHeaderValue_(sheet, headers, "預約編號", targetId);

  if (!row) {
    throw new Error("找不到這筆合約資料，請確認是否已產生合約。");
  }

  const context = getRowContext_(sheet, row);
  const storedToken = text_(context.rowData["簽名金鑰"]);

  if (!storedToken || storedToken !== targetToken) {
    throw new Error("簽名連結已失效，請向店家索取新的簽名連結。");
  }

  return context;
}

function updateSelectedReservationStatus_(status) {
  try {
    const context = getSelectedReservationContextFromAnySheet_();
    const statusColumn = getHeaderColumn_(context.headers, "狀態");

    if (!statusColumn) {
      throw new Error("找不到「狀態」欄位。");
    }

    context.sheet.getRange(context.row, statusColumn).setValue(status);
    clearAvailabilityCache_();
    showAlert_(`預約 ${context.rowData["預約編號"] || ""} 已標記為「${status}」。`);
  } catch (error) {
    showAlert_(error.message);
    throw error;
  }
}

function prepareContractDetailFromManager_() {
  const manager = getContractManagerData_();
  const reservationContext = getReservationContextById_(manager.reservationId);
  const contractSheet = getContractSheet_();
  const contractHeaders = ensureContractHeaders_(contractSheet);
  const detail = buildContractDetailFromReservation_(reservationContext.rowData);

  if (manager.lessorName) {
    detail["出租人姓名"] = manager.lessorName;
  }

  if (manager.lessorPhone) {
    detail["出租人電話"] = manager.lessorPhone;
  }

  const row = upsertContractDetail_(contractSheet, contractHeaders, detail);
  return `已建立/更新合約明細：${manager.reservationId}。請到「合約明細」第 ${row} 列確認細項。`;
}

function generateContractFromManager_() {
  const manager = getContractManagerData_();
  const contractSheet = getContractSheet_();
  const contractHeaders = ensureContractHeaders_(contractSheet);
  const contractRow = findRowByHeaderValue_(contractSheet, contractHeaders, "預約編號", manager.reservationId);

  if (!contractRow) {
    throw new Error("尚未建立合約明細，請先勾選「建立/更新合約明細」。");
  }

  const { signatureUrl } = generateContractForRow_(contractSheet, contractRow);
  return `合約書已產生：${manager.reservationId}。PDF 與簽名連結已寫入「合約明細」。\n簽名連結：${signatureUrl}`;
}

function repairUnsignedContractEquipmentFromManager_() {
  const manager = getContractManagerData_();
  const contractSheet = getContractSheet_();
  const headers = getSheetHeaders_(contractSheet);
  const row = findRowByHeaderValue_(contractSheet, headers, "預約編號", manager.reservationId);

  if (!row) {
    throw new Error(`合約明細找不到預約編號：${manager.reservationId}`);
  }

  const result = repairUnsignedContractEquipmentTable_(contractSheet, row);
  return `已修復 ${manager.reservationId} 的設備表格，原檔已保留。\nGoogle 文件：${result.documentUrl}\nPDF：${result.pdfUrl}`;
}

function generateContractForRow_(sheet, row) {
  const lock = LockService.getScriptLock();

  if (!lock.tryLock(30000)) {
    throw new Error("合約正在處理中，請稍後再試。");
  }

  try {
    const context = getRowContext_(sheet, row);
    assertContractNotGenerated_(context.rowData);
    validateContractDetail_(context.rowData);
    const result = createContractFiles_(context.rowData);
    const signatureUrl = writeContractResult_(sheet, context.headers, row, result);
    return { result, signatureUrl };
  } finally {
    lock.releaseLock();
  }
}

function assertContractNotGenerated_(rowData) {
  const status = text_(rowData["合約狀態"]);
  const existingOutputs = [
    "合約文件", "合約PDF", "合約產生時間", "簽名檔案", "簽署完成PDF", "簽名時間"
  ];

  if (status === "已產生" || status === "已簽署"
    || existingOutputs.some((header) => text_(rowData[header]))) {
    throw new Error("這筆預約已有合約，已停止重複產生。修改合約明細不會更新既有文件或 PDF，請先檢查原合約與簽名連結。");
  }
}

function repairUnsignedContractEquipmentTable_(sheet, row) {
  const lock = LockService.getScriptLock();

  if (!lock.tryLock(30000)) {
    throw new Error("合約正在處理中，請稍後再試。");
  }

  try {
    const context = getRowContext_(sheet, row);
    const data = context.rowData;

    if (text_(data["合約狀態"]) !== "已產生"
      || text_(data["簽名狀態"]) !== "待簽署"
      || ["簽名檔案", "簽署完成PDF", "簽名時間"].some((header) => text_(data[header]))) {
      throw new Error("只能修復已產生、尚未簽署的合約；已簽署文件不會變更。");
    }

    const documentId = getDriveFileIdFromUrl_(data["合約文件"]);
    const oldPdfUrl = text_(data["合約PDF"]);
    const documentColumn = getHeaderColumn_(context.headers, "合約文件");
    const pdfColumn = getHeaderColumn_(context.headers, "合約PDF");

    if (!documentId || !oldPdfUrl || !documentColumn || !pdfColumn) {
      throw new Error("找不到原合約文件或 PDF，請先檢查這列的連結。");
    }

    const folder = getContractFolder_();
    const originalFile = DriveApp.getFileById(documentId);
    const originalBody = DocumentApp.openById(documentId).getBody();
    const equipmentTable = findEquipmentTable_(originalBody);
    const items = readOddEquipmentItems_(equipmentTable);
    const tableIndex = originalBody.getChildIndex(equipmentTable);
    const copyName = sanitizeFilename_(originalFile.getName().replace(/( 設備表格修正版)+$/, "") + " 設備表格修正版");
    const documentFile = originalFile.makeCopy(copyName, folder);
    const document = DocumentApp.openById(documentFile.getId());
    const body = document.getBody();
    const copiedTable = body.getChild(tableIndex).asTable();
    writeEquipmentTable_(body, items, tableIndex);
    body.removeChild(copiedTable);
    body.replaceText("面交時會確認設備皆為正常狀態，並拍照留存紀錄。", "面交時請確認設備皆為正常狀態，若有問題請當場提出。");
    document.saveAndClose();
    mergeEquipmentTail_(documentFile.getId(), items);
    Utilities.sleep(300);

    shareContractFile_(documentFile);
    const pdfFile = folder.createFile(documentFile.getAs(MimeType.PDF).setName(`${copyName}.pdf`));
    shareContractFile_(pdfFile);

    const documentCell = sheet.getRange(row, documentColumn);
    const pdfCell = sheet.getRange(row, pdfColumn);
    documentCell.setValue(documentFile.getUrl());
    pdfCell.setValue(pdfFile.getUrl());
    documentCell.setNote(`修復前文件：${text_(data["合約文件"])}`);
    pdfCell.setNote(`修復前 PDF：${oldPdfUrl}`);
    return { documentUrl: documentFile.getUrl(), pdfUrl: pdfFile.getUrl() };
  } finally {
    lock.releaseLock();
  }
}

function repairContractSignatureLinks_() {
  const sheet = getContractSheet_();
  const headers = ensureContractHeaders_(sheet);
  const reservationIdColumn = getHeaderColumn_(headers, "預約編號");

  if (!reservationIdColumn) {
    throw new Error("找不到「預約編號」欄位，請先重新整理合約明細。");
  }

  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return "合約明細目前沒有資料列可修復。";
  }

  let repairedCount = 0;

  for (let row = 2; row <= lastRow; row += 1) {
    const reservationId = text_(sheet.getRange(row, reservationIdColumn).getDisplayValue());

    if (!reservationId) {
      continue;
    }

    const signatureToken = getOrCreateSignatureToken_(sheet, headers, row);
    const signatureUrl = buildSignatureUrl_(reservationId, signatureToken);
    writeSignatureLink_(sheet, headers, row, signatureUrl);
    repairedCount += 1;
  }

  formatContractSheet_(sheet, headers);
  return `已修復 ${repairedCount} 筆簽名連結。`;
}

function repairSignedContractPdfs_() {
  const sheet = getContractSheet_();
  const headers = ensureContractHeaders_(sheet);
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return "合約明細目前沒有資料列可修復。";
  }

  let repairedCount = 0;
  let skippedCount = 0;

  for (let row = 2; row <= lastRow; row += 1) {
    const context = getRowContext_(sheet, row);
    const rowData = context.rowData;

    if (!/已簽署/.test(text_(rowData["簽名狀態"]))) {
      skippedCount += 1;
      continue;
    }

    if (getContractCellLink_(sheet, headers, row, "簽署完成PDF")) {
      skippedCount += 1;
      continue;
    }

    const signatureFileId = getDriveFileIdFromUrl_(rowData["簽名檔案"]);

    if (!signatureFileId || !text_(rowData["合約文件"])) {
      skippedCount += 1;
      continue;
    }

    const signatureFile = DriveApp.getFileById(signatureFileId);
    const signedAt = parseContractSignedAt_(rowData["簽名時間"]);
    const signedPdfFile = createSignedContractPdf_(rowData, signatureFile, signedAt);
    writeSignedPdfLink_(sheet, headers, row, signedPdfFile.getUrl());
    repairedCount += 1;
  }

  formatContractSheet_(sheet, headers);
  return `已補產生 ${repairedCount} 筆已簽署 PDF，略過 ${skippedCount} 筆。`;
}

function updateReservationStatusFromManager_(status) {
  const manager = getContractManagerData_();
  const context = getReservationContextById_(manager.reservationId);
  const statusColumn = getHeaderColumn_(context.headers, "狀態");

  if (!statusColumn) {
    throw new Error("找不到「狀態」欄位。");
  }

  context.sheet.getRange(context.row, statusColumn).setValue(status);
  clearAvailabilityCache_();
  return `預約 ${manager.reservationId} 已標記為「${status}」。`;
}

function getSelectedReservationContext_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("請先在試算表中選擇一筆預約資料。");
  }

  const sheet = spreadsheet.getActiveSheet();

  if (!sheet || sheet.getName() !== SHEET_NAME) {
    throw new Error(`請先到「${SHEET_NAME}」工作表選擇要處理的預約列。`);
  }

  return getSelectedRowContext_(sheet);
}

function getSelectedReservationContextFromAnySheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("請先在試算表中選擇一筆資料。");
  }

  const activeSheet = spreadsheet.getActiveSheet();

  if (activeSheet.getName() === SHEET_NAME) {
    return getSelectedRowContext_(activeSheet);
  }

  if (activeSheet.getName() === CONTRACT_SHEET_NAME) {
    const contractContext = getSelectedRowContext_(activeSheet);
    const reservationId = contractContext.rowData["預約編號"];
    return getReservationContextById_(reservationId);
  }

  throw new Error(`請先到「${SHEET_NAME}」或「${CONTRACT_SHEET_NAME}」工作表選擇一列。`);
}

function getSelectedContractContext_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error("請先在試算表中選擇一筆合約明細。");
  }

  const activeSheet = spreadsheet.getActiveSheet();

  if (activeSheet.getName() === CONTRACT_SHEET_NAME) {
    ensureContractHeaders_(activeSheet);
    return getSelectedRowContext_(activeSheet);
  }

  if (activeSheet.getName() === SHEET_NAME) {
    const reservationContext = getSelectedRowContext_(activeSheet);
    const contractSheet = getContractSheet_();
    const contractHeaders = ensureContractHeaders_(contractSheet);
    const contractRow = findRowByHeaderValue_(contractSheet, contractHeaders, "預約編號", reservationContext.rowData["預約編號"]);

    if (!contractRow) {
      const detail = buildContractDetailFromReservation_(reservationContext.rowData);
      const row = upsertContractDetail_(contractSheet, contractHeaders, detail);
      contractSheet.activate();
      contractSheet.setActiveRange(contractSheet.getRange(row, 1, 1, contractHeaders.length));
      throw new Error(`已先建立「合約明細」第 ${row} 列。請確認細項後，再按一次「產生合約書」。`);
    }

    return getRowContext_(contractSheet, contractRow);
  }

  throw new Error(`請先到「${SHEET_NAME}」或「${CONTRACT_SHEET_NAME}」工作表選擇一列。`);
}

function getSelectedRowContext_(sheet) {
  const range = sheet.getActiveRange();

  if (!range || range.getRow() < 2) {
    throw new Error("請選擇資料列，不要選標題列。");
  }

  return getRowContext_(sheet, range.getRow());
}

function getRowContext_(sheet, row) {
  const headers = getSheetHeaders_(sheet);
  const values = sheet.getRange(row, 1, 1, headers.length).getDisplayValues()[0];
  const rowData = {};

  headers.forEach((header, index) => {
    if (header) {
      rowData[header] = values[index];
    }
  });

  return { sheet, headers, row, rowData };
}

function getReservationContextById_(reservationId) {
  const sheet = getReservationSheet_();
  const headers = ensureHeaders_(sheet);
  const row = findRowByHeaderValue_(sheet, headers, "預約編號", reservationId);

  if (!row) {
    throw new Error(`找不到預約編號：${reservationId}`);
  }

  return getRowContext_(sheet, row);
}

function getSheetHeaders_(sheet) {
  return sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getDisplayValues()[0].map(canonicalHeader_);
}

function getContractSheet_() {
  const spreadsheet = getReservationSpreadsheet_();
  let sheet = spreadsheet.getSheetByName(CONTRACT_SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONTRACT_SHEET_NAME);
  }

  ensureContractHeaders_(sheet);
  return sheet;
}

function getContractManagerSheet_(options) {
  const spreadsheet = getReservationSpreadsheet_();
  let sheet = spreadsheet.getSheetByName(CONTRACT_MANAGER_SHEET_NAME);
  const settings = options || {};

  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONTRACT_MANAGER_SHEET_NAME);
  }

  if (settings.forceFormat || !isContractManagerSheetReady_(sheet)) {
    formatContractManagerSheet_(sheet);
  }

  ensureContractManagerRepairAction_(sheet);

  return sheet;
}

function ensureContractManagerRepairAction_(sheet) {
  if (text_(sheet.getRange("A10").getDisplayValue()) === "修復未簽署合約設備表格") {
    return;
  }

  ensureSheetSize_(sheet, 10, 3);
  sheet.getRange("A10:C10").setValues([[
    "修復未簽署合約設備表格", "", "保留原檔，重建單數設備表格與 PDF；已簽署合約不可使用"
  ]]);
  sheet.getRange("A10").setBackground("#f5f3ff").setFontWeight("bold");
  sheet.getRange("C10").setFontColor("#64748b").setFontSize(10);
  sheet.getRange("A10:C10").setVerticalAlignment("middle").setWrap(true);
  sheet.getRange("B10").clearDataValidations().insertCheckboxes().setValue(false)
    .setBackground("#eff6ff").setFontColor("#1d4ed8")
    .setFontWeight("bold").setHorizontalAlignment("center");
}

function isContractManagerSheetReady_(sheet) {
  return text_(sheet.getRange("A1").getDisplayValue()) === CONTRACT_MANAGER_SHEET_NAME
    && text_(sheet.getRange("A7").getDisplayValue()) === "建立/更新合約明細"
    && text_(sheet.getRange("A8").getDisplayValue()) === "產生合約書"
    && text_(sheet.getRange("A9").getDisplayValue()) === "修復已簽署PDF";
}

function formatContractManagerSheet_(sheet) {
  ensureSheetSize_(sheet, 9, 3);

  const existingValues = sheet.getLastRow() >= 5
    ? sheet.getRange("B2:B5").getDisplayValues().map((row) => row[0])
    : ["", "", "", ""];
  existingValues[2] = normalizePhoneForSheet_(existingValues[2]);

  sheet.getRange(1, 1, sheet.getMaxRows(), sheet.getMaxColumns()).clearDataValidations();
  sheet.clear();
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 220);
  sheet.setColumnWidth(3, 420);
  sheet.getRange("B2:B4").setNumberFormat("@");

  sheet.getRange("A1:C1").merge()
    .setValue("合約操作")
    .setBackground("#7c3aed")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");

  const rows = [
    ["預約編號", existingValues[0], "先填要處理的預約編號，例如 G45678"],
    ["出租人姓名", existingValues[1], "可先留空；建立合約明細後也能再補"],
    ["出租人電話", existingValues[2], "可先留空；建立合約明細後也能再補"],
    ["執行結果", existingValues[3], "這裡會顯示最後一次操作結果"],
    ["", "", ""],
    ["建立/更新合約明細", "", "先把預約資料帶到「合約明細」給你確認"],
    ["產生合約書", "", "確認「合約明細」後再點，會建立 Google 文件與 PDF"],
    ["修復已簽署PDF", "", "已簽署但尚未產生完成 PDF 時使用"],
  ];

  sheet.getRange(2, 1, rows.length, 3).setValues(rows);
  sheet.getRange("A2:A9")
    .setBackground("#f5f3ff")
    .setFontWeight("bold");
  sheet.getRange("C2:C9")
    .setFontColor("#64748b")
    .setFontSize(10);
  sheet.getRange("A1:C9")
    .setVerticalAlignment("middle")
    .setWrap(true);
  sheet.getRange("B7:B9").clearDataValidations();
  sheet.getRange("B7:B9")
    .clearContent()
    .insertCheckboxes()
    .setValue(false);
  sheet.getRange("B7:B9")
    .setBackground("#eff6ff")
    .setFontColor("#1d4ed8")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");
  sheet.getRange("B2:B5").setBackground("#ffffff");
  sheet.getRange("B5").setBackground("#ecfeff").setWrap(true);
}

function makeContractManagerActionFormula_(action, label, key) {
  const url = `${WEB_APP_URL}?action=contractManager&managerAction=${encodeURIComponent(action)}&key=${encodeURIComponent(key)}`;
  return `=HYPERLINK("${url}","${label}")`;
}

function getContractManagerData_() {
  const sheet = getContractManagerSheet_();
  const reservationId = text_(sheet.getRange("B2").getDisplayValue());

  if (!reservationId) {
    throw new Error("請先在「合約操作」B2 填入預約編號。");
  }

  return {
    sheet,
    reservationId,
    lessorName: text_(sheet.getRange("B3").getDisplayValue()),
    lessorPhone: text_(sheet.getRange("B4").getDisplayValue())
  };
}

function writeContractManagerStatus_(message) {
  const sheet = getContractManagerSheet_();
  sheet.getRange("B5").setValue(`${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "MM/dd HH:mm")} ${message}`);
}

function getContractManagerActionKey_() {
  const properties = PropertiesService.getScriptProperties();
  let key = properties.getProperty(CONTRACT_MANAGER_ACTION_KEY_PROPERTY);

  if (!key) {
    key = Utilities.getUuid().replace(/-/g, "");
    properties.setProperty(CONTRACT_MANAGER_ACTION_KEY_PROPERTY, key);
  }

  return key;
}

function validateContractManagerActionKey_(key) {
  if (text_(key) !== getContractManagerActionKey_()) {
    throw new Error("合約操作金鑰不正確，請重新執行 setupContractManager 更新操作連結。");
  }
}

function ensureContractHeaders_(sheet) {
  ensureSheetSize_(sheet, 1, CONTRACT_HEADERS.length);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONTRACT_HEADERS);
    formatContractSheet_(sheet, CONTRACT_HEADERS);
    return CONTRACT_HEADERS.slice();
  }

  const currentHeaders = getSheetHeaders_(sheet);
  const missingHeaders = CONTRACT_HEADERS.filter((header) => currentHeaders.indexOf(header) === -1);
  const headers = currentHeaders.concat(missingHeaders);

  if (missingHeaders.length) {
    ensureSheetSize_(sheet, 1, headers.length);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }

  formatContractSheet_(sheet, headers);
  return headers;
}

function formatContractSheet_(sheet, headers) {
  const lastRow = Math.max(sheet.getLastRow(), 1);
  const lastColumn = headers.length;

  ensureSheetSize_(sheet, lastRow, lastColumn);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(1);
  sheet.getRange(1, 1, 1, lastColumn)
    .setBackground("#1d4ed8")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");
  sheet.getRange(1, 1, lastRow, lastColumn)
    .setVerticalAlignment("middle")
    .setWrap(true);

  const widths = {
    "預約編號": 120,
    "合約狀態": 90,
    "出租人姓名": 120,
    "出租人電話": 120,
    "承租人姓名": 120,
    "承租人電話": 120,
    "租借開始時間": 180,
    "租借結束時間": 180,
    "取機地點": 130,
    "還機地點": 130,
    "租借設備清單": 360,
    "預估租金": 95,
    "押金": 95,
    "押金方式": 170,
    "已付定金": 95,
    "剩餘款項": 95,
    "合約文件": 260,
    "合約PDF": 260,
    "合約產生時間": 150,
    "簽名連結": 260,
    "簽名狀態": 90,
    "簽名檔案": 260,
    "簽署完成PDF": 260,
    "簽名時間": 150,
    "簽名金鑰": 220
  };

  headers.forEach((header, index) => {
    sheet.setColumnWidth(index + 1, widths[header] || 120);
  });

  const statusColumn = getHeaderColumn_(headers, "合約狀態");

  if (statusColumn) {
    const range = sheet.getRange(2, statusColumn, Math.max(sheet.getMaxRows() - 1, 1), 1);
    const validation = SpreadsheetApp.newDataValidation()
      .requireValueInList(["草稿", "已產生", "已簽署", "取消"], true)
      .setAllowInvalid(false)
      .build();
    range.setDataValidation(validation);
  }

  ["預估租金", "總租金", "押金", "已付定金", "剩餘款項"].forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(2, column, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat("#,##0");
    }
  });

  getPhoneTextHeaders_().forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(2, column, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat("@");
    }
  });
  repairPhoneColumn_(sheet, headers);

  ["合約產生時間", "簽名時間"].forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(2, column, Math.max(sheet.getMaxRows() - 1, 1), 1).setNumberFormat("yyyy-mm-dd hh:mm");
    }
  });
}

function buildContractDetailFromReservation_(reservationData) {
  const dates = getDatesFromRowData_(reservationData);
  const itemIds = normalizeItemIds_(reservationData["物品 ID"]);
  const totalRent = number_(reservationData["預估租金"]);
  const locationFee = number_(reservationData["地點加價"]);
  const deposit = number_(reservationData["押金"]);
  const paidDeposit = getDefaultPaidDeposit_(reservationData);
  const legacyTotalRent = totalRent + locationFee;

  return {
    "預約編號": reservationData["預約編號"],
    "合約狀態": "草稿",
    "出租人姓名": plainText_(PropertiesService.getScriptProperties().getProperty(CONTRACT_LESSOR_NAME_PROPERTY)),
    "出租人電話": plainText_(PropertiesService.getScriptProperties().getProperty(CONTRACT_LESSOR_PHONE_PROPERTY)),
    "承租人姓名": reservationData["姓名"],
    "承租人電話": reservationData["電話"],
    "租借開始時間": dates.length ? formatContractDateTime_(dates[0]) : "",
    "租借結束時間": dates.length ? formatContractDateTime_(addDaysToDateString_(dates[dates.length - 1], 1)) : "",
    "取機地點": reservationData["取機地點"],
    "還機地點": reservationData["還機地點"],
    "租借設備清單": getContractEquipmentLines_(itemIds, reservationData["租借物品"], reservationData[PHONE_STAND_HEADER]).join("\n"),
    "預估租金": totalRent || "",
    "總租金": totalRent || "",
    "押金": deposit || "",
    "押金方式": reservationData["押金方式"],
    "已付定金": paidDeposit || "",
    "剩餘款項": totalRent || deposit || paidDeposit ? Math.max(totalRent + deposit - paidDeposit, 0) : "",
    "合約文件": "",
    "合約PDF": "",
    "合約產生時間": "",
    _legacyTotalRent: locationFee ? legacyTotalRent : "",
    _legacyRemainingAmount: locationFee ? Math.max(legacyTotalRent + deposit - paidDeposit, 0) : ""
  };
}

function getDatesFromRowData_(rowData) {
  const selectedDates = text_(rowData["租借日期"]);

  if (selectedDates) {
    return normalizeDateList_(selectedDates.split(/[,，\s]+/));
  }

  return expandDateRange_(rowData["租借開始日期"], rowData["租借結束日期"]);
}

function getDefaultPaidDeposit_(rowData) {
  return 500;
}

function getContractEquipmentLines_(itemIds, rentalPackageText, phoneStand) {
  const itemSet = toSet_(itemIds || []);
  const lines = [];
  const lensItemIds = getSelectedLensItemIds_(itemSet);
  const comboLensItemId = getSelectedComboLensItemId_(itemSet, rentalPackageText);

  if (comboLensItemId) {
    TELEGRAM_COMBO_CONFIGS[comboLensItemId].details.forEach((detail) => lines.push(detail));
    lensItemIds
      .filter((itemId) => itemId !== comboLensItemId)
      .forEach((itemId) => lines.push(ITEM_LABELS[itemId]));
  } else {
    [ITEM_PHONE, ITEM_LENS, ITEM_LENS_200].forEach((itemId) => {
      if (itemSet[itemId]) {
        lines.push(ITEM_LABELS[itemId]);
      }
    });
  }

  if (itemSet[ITEM_RAYBAN]) {
    lines.push(ITEM_LABELS[ITEM_RAYBAN]);
  }

  if (lensItemIds.length && lines.indexOf(LENS_CASE_LABEL) === -1) {
    lines.push(LENS_CASE_LABEL);
  }

  if (text_(phoneStand) === "需要") {
    lines.push(PHONE_STAND_LABEL);
  }

  return lines;
}

function upsertContractDetail_(sheet, headers, detail) {
  const reservationId = detail["預約編號"];

  if (!reservationId) {
    throw new Error("這筆預約沒有預約編號，無法建立合約明細。");
  }

  let row = findRowByHeaderValue_(sheet, headers, "預約編號", reservationId);
  const isNew = !row;

  if (!row) {
    row = Math.max(sheet.getLastRow() + 1, 2);
  }

  if (row > sheet.getMaxRows()) {
    sheet.insertRowsAfter(sheet.getMaxRows(), row - sheet.getMaxRows());
  }

  ensureSheetSize_(sheet, row, headers.length);
  if (isNew) {
    sheet.getRange(row, 1, 1, headers.length)
      .setValues([headers.map((header) => valueOrBlank_(detail, header))]);
  } else {
    const range = sheet.getRange(row, 1, 1, headers.length);
    const currentValues = range.getDisplayValues()[0];
    const currentFormulas = range.getFormulas()[0];
    const rowData = {};
    headers.forEach((header, index) => { rowData[header] = currentValues[index]; });
    assertContractNotGenerated_(rowData);

    headers.forEach((header, index) => {
      if (currentFormulas[index]) {
        return;
      }

      const currentValue = currentValues[index];
      const nextValue = valueOrBlank_(detail, header);
      if ((shouldRefreshContractDetailValue_(header, currentValue, nextValue, detail)
        || !text_(currentValue)) && nextValue !== "") {
        sheet.getRange(row, index + 1).setValue(nextValue);
      }
    });
  }

  formatContractSheet_(sheet, headers);
  return row;
}

function ensureSheetSize_(sheet, minRows, minColumns) {
  if (sheet.getMaxRows() < minRows) {
    sheet.insertRowsAfter(sheet.getMaxRows(), minRows - sheet.getMaxRows());
  }

  if (sheet.getMaxColumns() < minColumns) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), minColumns - sheet.getMaxColumns());
  }
}

function shouldRefreshContractDetailValue_(header, currentValue, nextValue, detail) {
  if (header === "租借設備清單") {
    return text_(currentValue) !== text_(nextValue);
  }

  const autoRefreshHeaders = ["預估租金", "總租金", "押金", "已付定金", "剩餘款項"];

  if (autoRefreshHeaders.indexOf(header) === -1) {
    return false;
  }

  const nextNumber = number_(nextValue);

  if (nextNumber === "") {
    return false;
  }

  const currentText = text_(currentValue);
  const currentNumber = number_(currentValue);

  if (header === "預估租金" && currentNumber === number_(detail._legacyTotalRent)) {
    return true;
  }

  if (header === "剩餘款項" && currentNumber === number_(detail._legacyRemainingAmount)) {
    return true;
  }

  return !currentText || currentNumber === 0 || isBlankOrSheetError_(currentText);
}

function findRowByHeaderValue_(sheet, headers, header, value) {
  const column = getHeaderColumn_(headers, header);
  const targetValue = text_(value);
  const dataRows = sheet.getLastRow() - 1;

  if (!column || !targetValue || dataRows < 1) {
    return 0;
  }

  const values = sheet.getRange(2, column, dataRows, 1).getDisplayValues();

  for (let index = 0; index < values.length; index += 1) {
    if (text_(values[index][0]) === targetValue) {
      return index + 2;
    }
  }

  return 0;
}

function validateContractDetail_(rowData) {
  const requiredHeaders = [
    "出租人姓名",
    "出租人電話",
    "承租人姓名",
    "承租人電話",
    "租借開始時間",
    "租借結束時間",
    "取機地點",
    "還機地點",
    "租借設備清單",
    "預估租金",
    "押金",
    "已付定金",
    "剩餘款項"
  ];
  const missing = requiredHeaders.filter((header) => !text_(rowData[header]));

  if (missing.length) {
    throw new Error(`合約明細尚未填完整：${missing.join("、")}`);
  }
}

function createContractFiles_(rowData) {
  const reservationId = text_(rowData["預約編號"]) || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyyMMddHHmm");
  const fileBaseName = sanitizeFilename_(`${reservationId} 設備租借合約書`);
  const folder = getContractFolder_();
  const document = DocumentApp.create(fileBaseName);
  const documentId = document.getId();
  const body = document.getBody();

  configureContractBody_(body);

  appendContractTitle_(body);
  appendContractSection_(body, "一、基本資料");
  appendContractInfoTable_(body, rowData);
  appendContractSection_(body, "二、租借設備清單");
  const equipmentItems = splitLines_(rowData["租借設備清單"]);
  writeEquipmentTable_(body, equipmentItems);
  appendContractSection_(body, "三、費用清單");
  appendContractFeeTable_(body, rowData);
  appendContractSection_(body, "四、定金須知");
  const earnestMoneyIntro = appendCompactParagraph_(body, "雙方同意本租借契約為個人間之民事約定，排除民法第249條第3款之適用，並遵守下列約定：", CONTRACT_BODY_FONT_SIZE, 0, 1);
  earnestMoneyIntro.setIndentStart(18);
  earnestMoneyIntro.setIndentFirstLine(0);
  appendContractBullets_(body, [
    "承租人若於預定租借日（不含當日）前 14 天以上取消預約，出租人將退還已付定金之全額。",
    "承租人若於預定租借日（不含當日）前 14 天之內取消預約，承租人不得請求返還定金，該定金全額由出租人沒收。",
    "出租人若因故（包括但不限於設備損壞、前一手延遲歸還、個人突發狀況等事由）致無法出租時，出租人僅負退還已收定金全額之義務，不適用加倍返還定金之規定。承租人同意定金全額退還後，雙方契約即告終止，承租人不得再向出租人請求任何其餘的損害賠償、車資、替代租借之差額或違約金。",
    "因颱風、地震等天災導致活動取消，將退還已付定金之全額。"
  ]);
  appendContractSection_(body, "五、使用規範");
  appendContractBullets_(body, [
    "請愛護設備，禁止改機、禁止拆機、禁止刷機，除了相機功能外，請勿擅自更改系統設置。",
    "所有照片影片請自行備份，並刪除後歸還，若有登入任何帳號，歸還前請自行登出。",
    "取機時電量會在80%以上，歸還時麻煩電量也請維持在80%以上。"
  ]);
  appendContractSection_(body, "六、設備損壞及遺失");
  appendContractBullets_(body, [
    "面交時請確認設備皆為正常狀態，若有問題請當場提出。",
    "設備非相機功能若有受損，將視情況扣除押金。",
    "設備相機功能若有受損，需照原購買價格買斷。",
    "若設備遺失需賠償原購買價格，若押金不足以賠償，仍需補足差額。",
    "若設備損壞或遺失造成後續客人無法租借，需賠償後續預定租借日（不含當日）前 14 天之內，已預約客人的定金。"
  ]);
  appendContractSection_(body, "七、逾期歸還");
  appendContractBullets_(body, [
    "於雙方約定時間內未準時歸還，超時每一小時扣除押金100元，若有狀況請提前告知協商。",
    "若超時造成當日後續客人預約時間無法準時交機，需額外賠償後續客人的定金。",
    "若超時一天以上且無法聯繫或協商無法達成共識，將採取法律行動，產生的費用由承租方承擔。"
  ]);
  appendContractDepositSection_(body, rowData);
  appendContractSection_(body, "九、簽名確認");
  appendContractSignatureTable_(body, rowData);
  appendContractFinalConfirmation_(body);

  document.saveAndClose();
  mergeEquipmentTail_(documentId, equipmentItems);

  const documentFile = DriveApp.getFileById(documentId);
  moveFileToFolder_(documentFile, folder);
  shareContractFile_(documentFile);
  const pdfFile = folder.createFile(documentFile.getAs(MimeType.PDF).setName(`${fileBaseName}.pdf`));
  shareContractFile_(pdfFile);

  return {
    documentUrl: documentFile.getUrl(),
    pdfUrl: pdfFile.getUrl(),
    generatedAt: new Date()
  };
}

function configureContractBody_(body) {
  body.setPageWidth(CONTRACT_PAGE_WIDTH);
  body.setPageHeight(CONTRACT_PAGE_HEIGHT);
  body.setMarginTop(24);
  body.setMarginBottom(24);
  body.setMarginLeft(36);
  body.setMarginRight(36);
  body.setAttributes({
    [DocumentApp.Attribute.FONT_FAMILY]: "Microsoft JhengHei",
    [DocumentApp.Attribute.FONT_SIZE]: CONTRACT_BODY_FONT_SIZE,
    [DocumentApp.Attribute.FOREGROUND_COLOR]: "#1f2937"
  });
}

function appendContractTitle_(body) {
  const title = body.appendParagraph("設備租借合約書");
  title.setHeading(DocumentApp.ParagraphHeading.TITLE)
    .setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  title.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1);
  title.editAsText().setForegroundColor("#111827").setFontSize(16).setBold(true);

  const subtitle = body.appendParagraph("@gem0816phone 設備出租");
  subtitle.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  subtitle.setSpacingBefore(0).setSpacingAfter(4).setLineSpacing(1);
  subtitle.editAsText().setForegroundColor("#5a6778").setFontSize(8);
}

function appendContractSection_(body, title) {
  const paragraph = body.appendParagraph(title)
    .setHeading(DocumentApp.ParagraphHeading.HEADING2);
  paragraph.setSpacingBefore(3).setSpacingAfter(1).setLineSpacing(1);
  paragraph.editAsText().setForegroundColor("#1f4d78").setFontSize(CONTRACT_SECTION_FONT_SIZE).setBold(true);
}

function appendContractInfoTable_(body, rowData) {
  const infoTable = body.appendTable([
    ["出租人姓名", rowData["出租人姓名"], "出租人電話", rowData["出租人電話"]],
    ["承租人姓名", rowData["承租人姓名"], "承租人電話", rowData["承租人電話"]],
    ["取機地點", rowData["取機地點"], "還機地點", rowData["還機地點"]]
  ]);
  styleContractTable_(infoTable, { headerRows: 0, labelColumns: [0, 2] });
  setContractInfoTableWidths_(infoTable);

  const periodTable = body.appendTable([
    [
      "租借期間",
      `${plainText_(rowData["租借開始時間"])} 至 ${plainText_(rowData["租借結束時間"])}`,
      "實際取還機時間，透過Threads訊息進行約定"
    ]
  ]);
  styleContractTable_(periodTable, { headerRows: 0, labelColumns: [0] });
  setContractPeriodTableWidths_(periodTable);
}

function findEquipmentTable_(body) {
  const tables = body.getTables().filter((table) =>
    table.getNumRows() >= 2 && table.getRow(0).getNumCells() === 4 &&
    plainText_(table.getRow(0).getCell(0).getText()) === "項次" &&
    plainText_(table.getRow(0).getCell(1).getText()) === "設備 / 配件"
  );
  if (tables.length !== 1) {
    throw new Error("找不到唯一的四欄設備清單，已停止處理。");
  }
  return tables[0];
}

function readOddEquipmentItems_(table) {
  const items = [];
  const last = table.getNumRows() - 1;
  for (let index = 1; index <= last; index += 1) {
    const row = table.getRow(index);
    const count = row.getNumCells();
    if (count !== 4 && !(index === last && count === 2)) {
      throw new Error("設備欄位不完整，已停止修復。");
    }
    for (let column = 0; column < count; column += 2) {
      const number = plainText_(row.getCell(column).getText());
      const item = plainText_(row.getCell(column + 1).getText());
      if (index === last && column === 2 && !number && !item) {
        continue;
      }
      if (number !== String(items.length + 1) || !item) {
        throw new Error("設備項次或名稱不完整，已停止修復。");
      }
      items.push(item);
    }
  }
  if (items.length % 2 === 0) {
    throw new Error("此設備清單不是單數項，無需修復。");
  }
  return items;
}

function writeEquipmentTable_(body, equipmentLines, tableIndex) {
  const singleItem = equipmentLines.length === 1;
  const rows = [singleItem
    ? ["項次", "設備 / 配件"]
    : ["項次", "設備 / 配件", "項次", "設備 / 配件"]];

  for (let index = 0; index < equipmentLines.length; index += 2) {
    rows.push([
      String(index + 1),
      equipmentLines[index],
      ...(singleItem ? [] : [
        equipmentLines[index + 1] ? String(index + 2) : "",
        equipmentLines[index + 1] || ""
      ])
    ]);
  }

  const table = tableIndex === undefined ? body.appendTable(rows) : body.insertTable(tableIndex, rows);
  styleEquipmentTable_(table, 1);
}

function styleEquipmentTable_(table, headerRows) {
  styleContractTable_(table, { headerRows, labelColumns: [0, 2] });
  // Google Docs shares column widths across every row, including the last one.
  const widths = table.getRow(0).getNumCells() === 2
    ? [CONTRACT_ITEM_NUMBER_WIDTH, CONTRACT_TABLE_WIDTH - CONTRACT_ITEM_NUMBER_WIDTH]
    : [CONTRACT_ITEM_NUMBER_WIDTH, CONTRACT_ITEM_TEXT_WIDTH, CONTRACT_ITEM_NUMBER_WIDTH, CONTRACT_ITEM_TEXT_WIDTH];
  widths.forEach((width, column) => table.setColumnWidth(column, width));
  if (widths.some((width, column) => Math.abs((table.getColumnWidth(column) || 0) - width) > 1)) {
    throw new Error("設備清單欄寬不正確，已停止匯出。");
  }
}

function docsEquipmentCellText_(cell) {
  return cell.content.map((part) =>
    part.paragraph.elements.map((element) => element.textRun ? element.textRun.content : "").join("")
  ).join("").trim();
}

function mergeEquipmentTail_(documentId, items) {
  if (items.length < 3 || items.length % 2 === 0) {
    return;
  }

  // TableCell.merge() removes cells; only a Docs table range creates a real column span.
  const last = Math.ceil(items.length / 2);
  try {
    const doc = Docs.Documents.get(documentId);
    const entry = doc.body.content.find(({ table }) => table && table.columns === 4 &&
      table.tableRows.length === last + 1 && docsEquipmentCellText_(table.tableRows[0].tableCells[0]) === "項次" &&
      docsEquipmentCellText_(table.tableRows[0].tableCells[1]) === "設備 / 配件");
    if (!entry) {
      throw new Error("找不到設備清單");
    }
    const tail = entry.table.tableRows[last].tableCells.map(docsEquipmentCellText_);
    if (tail.length !== 4 || tail[0] !== String(items.length) || tail[1] !== items[items.length - 1] ||
        tail[2] || tail[3]) {
      throw new Error("設備末列內容不符");
    }
    Docs.Documents.batchUpdate({
      writeControl: { requiredRevisionId: doc.revisionId },
      requests: [{ mergeTableCells: { tableRange: {
        tableCellLocation: { tableStartLocation: { index: entry.startIndex }, rowIndex: last, columnIndex: 1 },
        rowSpan: 1, columnSpan: 3
      } } }]
    }, documentId);

    const saved = Docs.Documents.get(documentId).body.content.find((part) => part.startIndex === entry.startIndex);
    const rows = saved.table.tableRows;
    const merged = rows[last].tableCells[1];
    if (merged.tableCellStyle.columnSpan !== 3 || merged.content.length !== 1 ||
        items.some((item, index) => {
          const cells = rows[1 + Math.floor(index / 2)].tableCells;
          const column = (index % 2) * 2;
          return docsEquipmentCellText_(cells[column]) !== String(index + 1) ||
            docsEquipmentCellText_(cells[column + 1]) !== item;
        })) {
      throw new Error("設備末列合併結果不符");
    }
  } catch (error) {
    // A standard Cloud project may not have the Docs API enabled.
    console.warn("Equipment cell merge unavailable; using a separate full-width final row.", error.name);
    const document = DocumentApp.openById(documentId);
    const body = document.getBody();
    const table = findEquipmentTable_(body);
    const actual = readOddEquipmentItems_(table);
    if (actual.length !== items.length || actual.some((item, index) => item !== items[index])) {
      throw new Error("設備清單內容不符，已停止匯出。");
    }
    const tail = body.insertTable(body.getChildIndex(table) + 1, [[String(items.length), items[items.length - 1]]]);
    styleEquipmentTable_(tail, 0);
    table.removeRow(last);
    document.saveAndClose();
  }
}

function appendContractFeeTable_(body, rowData) {
  const rows = [
    ["項目", "金額"],
    ["總租金", `NT. ${formatContractAmount_(getContractRentAmount_(rowData))} 元`],
    ["押金", getContractDepositDisplay_(rowData)],
    ["定金", `NT. ${formatContractAmount_(rowData["已付定金"])} 元 (定金交付後才會鎖定檔期，剩餘款項將於取機面交時當面付清)`],
    ["剩餘款項", `NT. ${formatContractAmount_(rowData["剩餘款項"])} 元`]
  ];
  const table = body.appendTable(rows);
  styleContractTable_(table, { headerRows: 1, labelColumns: [0] });
  setTwoColumnTableWidths_(table);
}

function appendContractDepositSection_(body, rowData) {
  if (requiresCertificateDeposit_(rowData)) {
    appendContractSection_(body, "八、押金及證件須知");
    appendContractBullets_(body, [
      "還機時確認設備無異常後，現場退還押金。",
      "若設備損壞、遺失或逾期未歸還，且雙方協調未達成共識，出租人將逕行依法採取法律行動（包含民刑事訴訟、聲請支付命令），並得以合約留存之證件資料作為訴訟被告資訊，承租人絕無異議。",
      "證件正本僅於面交時確認是承租人本人無誤，不收取。",
      "證件正本手持正反面的合照僅限本合約身分確認及後續法律訴訟備案使用，出租人保證不挪作他用。"
    ]);
    return;
  }

  appendContractSection_(body, "八、押金須知");
  appendContractBullets_(body, [
    "還機時確認設備無異常後，現場退還押金。",
    "若設備損壞且金額不足以賠償，且雙方協調未達成共識，將採取法律行動，產生的費用由承租方承擔。"
  ]);
}

function getContractRentAmount_(rowData) {
  return rowData["預估租金"] || rowData["總租金"];
}

function getContractDepositDisplay_(rowData) {
  const depositText = `NT. ${formatContractAmount_(rowData["押金"])} 元`;
  return requiresCertificateDeposit_(rowData)
    ? `${depositText} + 證件正本手持正反面合照 (身分證或駕照擇一且會上浮水印)`
    : depositText;
}

function requiresCertificateDeposit_(rowData) {
  const depositOption = text_(rowData["押金方式"]);

  if (/免證|不用證|不押證/i.test(depositOption)) {
    return false;
  }

  if (/證件|押證|身分證|身份證|駕照/i.test(depositOption)) {
    return true;
  }

  if (number_(rowData["已付定金"]) >= 1000) {
    return false;
  }

  if (number_(rowData["押金"]) >= 10000) {
    return false;
  }

  return true;
}

function appendContractSignatureTable_(body, rowData) {
  const table = body.appendTable([
    [`承租人 ${plainText_(rowData["承租人姓名"])} 簽名`, ""]
  ]);
  styleContractTable_(table, { headerRows: 0, labelColumns: [0] });
  setTwoColumnTableWidths_(table);
  styleSignatureRow_(table);
}

function createSignedContractPdf_(rowData, signatureFile, signedAt) {
  const documentId = getDriveFileIdFromUrl_(rowData["合約文件"]);

  if (!documentId) {
    throw new Error("找不到合約文件，請先重新產生合約書。");
  }

  const document = DocumentApp.openById(documentId);
  const body = document.getBody();
  const signatureTable = findContractSignatureTable_(body);

  if (!signatureTable) {
    throw new Error("找不到合約簽名欄位，請先重新產生合約書。");
  }

  placeSignatureImage_(signatureTable, signatureFile.getBlob());
  updateSignedAtFooter_(document, signedAt);
  document.saveAndClose();
  Utilities.sleep(300);

  const folder = getContractFolder_();
  const documentFile = DriveApp.getFileById(documentId);
  const signedPdfFile = folder.createFile(
    documentFile.getAs(MimeType.PDF).setName(`${sanitizeFilename_(documentFile.getName())} 已簽署.pdf`)
  );
  shareContractFile_(signedPdfFile);
  return signedPdfFile;
}

function findContractSignatureTable_(body) {
  for (let index = body.getNumChildren() - 1; index >= 0; index -= 1) {
    const child = body.getChild(index);

    if (child.getType() !== DocumentApp.ElementType.TABLE) {
      continue;
    }

    const table = child.asTable();

    if (table.getNumRows() < 1 || table.getRow(0).getNumCells() < 2) {
      continue;
    }

    const label = table.getRow(0).getCell(0).getText();

    if (/承租人/.test(label) && /簽名/.test(label)) {
      return table;
    }
  }

  return null;
}

function placeSignatureImage_(table, signatureBlob) {
  const row = table.getRow(0);
  const signatureCell = row.getCell(1);
  signatureCell.clear();
  signatureCell.setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
  signatureCell.setPaddingTop(3).setPaddingBottom(3).setPaddingLeft(4).setPaddingRight(4);

  const paragraph = signatureCell.appendParagraph("");
  paragraph.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
  paragraph.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1);
  const image = paragraph.appendInlineImage(signatureBlob);
  image.setWidth(168).setHeight(48);
}

function updateSignedAtFooter_(document, signedAt) {
  const footer = document.getFooter() || document.addFooter();
  footer.clear();
  const paragraph = footer.appendParagraph(`簽名送出時間：${formatContractSignedAt_(signedAt)}`);
  paragraph.setAlignment(DocumentApp.HorizontalAlignment.RIGHT);
  paragraph.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1);
  paragraph.editAsText().setFontSize(8).setForegroundColor("#1f4d78").setBold(true);
}

function formatContractSignedAt_(date) {
  return Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy年MM月dd日 HH點mm分");
}

function parseContractSignedAt_(value) {
  if (value instanceof Date) {
    return value;
  }

  const raw = text_(value);

  if (!raw) {
    return new Date();
  }

  const parsedDate = new Date(raw.replace(" ", "T"));
  return Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
}

function appendContractBullets_(body, items) {
  items.forEach((item) => {
    const listItem = body.appendListItem(item).setGlyphType(DocumentApp.GlyphType.BULLET);
    listItem.setSpacingBefore(0).setSpacingAfter(0).setLineSpacing(1);
    listItem.editAsText().setFontSize(CONTRACT_BODY_FONT_SIZE);
  });
}

function appendCompactParagraph_(body, text, fontSize, spacingBefore, spacingAfter) {
  const paragraph = body.appendParagraph(text);
  paragraph.setSpacingBefore(spacingBefore).setSpacingAfter(spacingAfter).setLineSpacing(1);
  paragraph.editAsText().setFontSize(fontSize);
  return paragraph;
}

function appendContractFinalConfirmation_(body) {
  appendContractFinalLine_(body, "承租人確認已閱讀、理解並同意本合約全部內容,且同意依本合約約定租借、使用及歸還設備。", 4);
  appendContractFinalLine_(body, "電子文件及電子簽章，在功能上等同於實體文件及簽章，不得僅因其電子形式而否認其法律效力。", 0);
}

function appendContractFinalLine_(body, text, spacingBefore) {
  const paragraph = appendCompactParagraph_(body, text, CONTRACT_BODY_FONT_SIZE, spacingBefore, 0);
  paragraph.editAsText().setBold(true);
}

function styleContractTable_(table, options) {
  const settings = options || {};
  const headerRows = settings.headerRows || 0;
  const labelColumns = settings.labelColumns || [];

  for (let rowIndex = 0; rowIndex < table.getNumRows(); rowIndex += 1) {
    const row = table.getRow(rowIndex);

    for (let cellIndex = 0; cellIndex < row.getNumCells(); cellIndex += 1) {
      const cell = row.getCell(cellIndex);
      const isHeader = rowIndex < headerRows;
      const isLabel = labelColumns.indexOf(cellIndex) !== -1;

      cell.setPaddingTop(1).setPaddingBottom(1).setPaddingLeft(4).setPaddingRight(4);
      cell.editAsText().setFontSize(CONTRACT_TABLE_FONT_SIZE).setForegroundColor("#1f4d78");

      if (isHeader || isLabel) {
        cell.setBackgroundColor(isHeader ? "#e8eef5" : "#f5f6f8");
        cell.editAsText().setBold(true);
      }
    }
  }
}

function setContractInfoTableWidths_(table) {
  for (let rowIndex = 0; rowIndex < table.getNumRows(); rowIndex += 1) {
    const row = table.getRow(rowIndex);

    if (row.getNumCells() === 1) {
      setTableRowWidths_(row, [CONTRACT_TABLE_WIDTH]);
    } else {
      setTableRowWidths_(row, [
        CONTRACT_INFO_LABEL_WIDTH,
        CONTRACT_INFO_VALUE_WIDTH,
        CONTRACT_INFO_LABEL_WIDTH,
        CONTRACT_INFO_VALUE_WIDTH
      ]);
    }
  }
}

function setContractPeriodTableWidths_(table) {
  for (let rowIndex = 0; rowIndex < table.getNumRows(); rowIndex += 1) {
    setTableRowWidths_(table.getRow(rowIndex), [
      CONTRACT_INFO_LABEL_WIDTH,
      220,
      CONTRACT_TABLE_WIDTH - CONTRACT_INFO_LABEL_WIDTH - 220
    ]);
  }
}

function setTwoColumnTableWidths_(table) {
  for (let rowIndex = 0; rowIndex < table.getNumRows(); rowIndex += 1) {
    setTableRowWidths_(table.getRow(rowIndex), [CONTRACT_LABEL_COLUMN_WIDTH, CONTRACT_VALUE_COLUMN_WIDTH]);
  }
}

function styleSignatureRow_(table) {
  const row = table.getRow(0);
  row.setMinimumHeight(54);

  for (let cellIndex = 0; cellIndex < row.getNumCells(); cellIndex += 1) {
    row.getCell(cellIndex).setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
  }
}

function setTableRowWidths_(row, widths) {
  for (let cellIndex = 0; cellIndex < row.getNumCells(); cellIndex += 1) {
    if (widths[cellIndex]) {
      row.getCell(cellIndex).setWidth(widths[cellIndex]);
    }
  }
}

function writeContractResult_(sheet, headers, row, result) {
  const rowData = getRowContext_(sheet, row).rowData;
  const reservationId = text_(rowData["預約編號"]);
  const signatureToken = getOrCreateSignatureToken_(sheet, headers, row);
  const signatureUrl = buildSignatureUrl_(reservationId, signatureToken);
  const values = {
    "合約狀態": "已產生",
    "合約文件": result.documentUrl,
    "合約PDF": result.pdfUrl,
    "合約產生時間": result.generatedAt,
    "簽名狀態": "待簽署"
  };

  Object.keys(values).forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(row, column).setValue(values[header]);
    }
  });

  writeSignatureLink_(sheet, headers, row, signatureUrl);
  formatContractSheet_(sheet, headers);
  return signatureUrl;
}

function writeSheetLink_(sheet, headers, row, header, url, label) {
  const column = getHeaderColumn_(headers, header);

  if (!column) {
    return;
  }

  const formula = `=HYPERLINK("${escapeSheetFormulaString_(url)}","${escapeSheetFormulaString_(label)}")`;
  sheet.getRange(row, column)
    .setFormula(formula)
    .setNote(url);
}

function writeSignatureLink_(sheet, headers, row, signatureUrl) {
  writeSheetLink_(sheet, headers, row, "簽名連結", signatureUrl, "點我簽名");
}

function writeSignedPdfLink_(sheet, headers, row, signedPdfUrl) {
  writeSheetLink_(sheet, headers, row, "簽署完成PDF", signedPdfUrl, "查看已簽署PDF");
}

function escapeSheetFormulaString_(value) {
  return text_(value).replace(/"/g, '""');
}

function writeSignatureResult_(sheet, headers, row, signatureFileUrl, signedAt, signedPdfUrl) {
  const values = {
    "合約狀態": "已簽署",
    "簽名狀態": "已簽署",
    "簽名檔案": signatureFileUrl,
    "簽名時間": signedAt
  };

  Object.keys(values).forEach((header) => {
    const column = getHeaderColumn_(headers, header);

    if (column) {
      sheet.getRange(row, column).setValue(values[header]);
    }
  });

  if (signedPdfUrl) {
    writeSignedPdfLink_(sheet, headers, row, signedPdfUrl);
  }

  formatContractSheet_(sheet, headers);
}

function getContractCellLink_(sheet, headers, row, header) {
  const column = getHeaderColumn_(headers, header);

  if (!column) {
    return "";
  }

  const range = sheet.getRange(row, column);
  const note = text_(range.getNote());

  if (note) {
    return note;
  }

  const formula = text_(range.getFormula());
  const match = formula.match(/^=HYPERLINK\("((?:""|[^"])*)"/i);

  if (match) {
    return match[1].replace(/""/g, '"');
  }

  const value = text_(range.getDisplayValue());
  return /^https?:\/\//i.test(value) ? value : "";
}

function getOrCreateSignatureToken_(sheet, headers, row) {
  const tokenColumn = getHeaderColumn_(headers, "簽名金鑰");

  if (!tokenColumn) {
    throw new Error("找不到「簽名金鑰」欄位，請先重新整理合約明細。");
  }

  const currentToken = text_(sheet.getRange(row, tokenColumn).getDisplayValue());

  if (currentToken) {
    return currentToken;
  }

  const token = Utilities.getUuid().replace(/-/g, "");
  sheet.getRange(row, tokenColumn).setValue(token);
  return token;
}

function buildSignatureUrl_(reservationId, signatureToken) {
  return `${SIGNATURE_PAGE_URL}?id=${encodeURIComponent(reservationId)}&token=${encodeURIComponent(signatureToken)}`;
}

function getDriveFileIdFromUrl_(value) {
  const url = text_(value);

  if (!url) {
    return "";
  }

  const patterns = [
    /\/d\/([A-Za-z0-9_-]+)/,
    /[?&]id=([A-Za-z0-9_-]+)/,
    /^([A-Za-z0-9_-]{20,})$/
  ];

  for (let index = 0; index < patterns.length; index += 1) {
    const match = url.match(patterns[index]);

    if (match) {
      return match[1];
    }
  }

  return "";
}

function getContractFolder_() {
  const properties = PropertiesService.getScriptProperties();
  const folderId = properties.getProperty(CONTRACT_FOLDER_ID_PROPERTY);

  if (folderId) {
    try {
      return DriveApp.getFolderById(folderId);
    } catch (error) {
      properties.deleteProperty(CONTRACT_FOLDER_ID_PROPERTY);
    }
  }

  const folders = DriveApp.getFoldersByName(CONTRACT_FOLDER_NAME);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(CONTRACT_FOLDER_NAME);
  properties.setProperty(CONTRACT_FOLDER_ID_PROPERTY, folder.getId());
  return folder;
}

function moveFileToFolder_(file, folder) {
  folder.addFile(file);

  try {
    DriveApp.getRootFolder().removeFile(file);
  } catch (error) {
    console.warn(`Unable to remove contract file from root folder: ${error.message}`);
  }
}

function shareContractFile_(file) {
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (error) {
    console.warn(`Unable to update contract file sharing: ${error.message}`);
  }
}

function formatContractDateTime_(dateString) {
  const normalized = normalizeDateValue_(dateString);

  if (!isValidDateString_(normalized)) {
    return "";
  }

  const [year, month, day] = normalized.split("-");
  return `${year}年${month}月${day}日 12點00分`;
}

function splitLines_(value) {
  return plainText_(value).split(/\r?\n+/).map((line) => line.trim()).filter(Boolean);
}

function formatContractAmount_(value) {
  const numericValue = Number(String(value).replace(/,/g, ""));

  if (!Number.isFinite(numericValue)) {
    return plainText_(value);
  }

  return Utilities.formatString("%s", Math.round(numericValue)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function sanitizeFilename_(value) {
  return plainText_(value).replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim();
}

function showAlert_(message) {
  try {
    SpreadsheetApp.getUi().alert(message);
  } catch (error) {
    Logger.log(message);
  }
}

function getBookedDates_(targetItemIds) {
  const bookedDateSet = getBookedDateSet_(targetItemIds);
  return Object.keys(bookedDateSet).sort();
}

function getCachedAvailabilityByDate_(targetItemIds) {
  const cache = CacheService.getScriptCache();
  const cacheKey = buildAvailabilityCacheKey_([]);
  const cachedValue = cache.get(cacheKey);
  let availability = null;

  if (cachedValue) {
    try {
      availability = JSON.parse(cachedValue);
    } catch (error) {
      cache.remove(cacheKey);
    }
  }

  if (!availability) {
    availability = getStoredAvailability_();

    if (availability) {
      cache.put(cacheKey, JSON.stringify(availability), AVAILABILITY_CACHE_SECONDS);
    }
  }

  if (!availability) {
    availability = getAvailabilityByDate_([]);
    cache.put(cacheKey, JSON.stringify(availability), AVAILABILITY_CACHE_SECONDS);
    storeAvailability_(availability);
  }

  return filterAvailabilityByItems_(availability, targetItemIds);
}

function getStoredAvailability_() {
  const properties = PropertiesService.getScriptProperties();
  const storedValue = properties.getProperty(AVAILABILITY_CACHE_PROPERTY);

  if (!storedValue) {
    return null;
  }

  try {
    const stored = JSON.parse(storedValue);

    if (!stored.expiresAt || stored.expiresAt <= Date.now() || !stored.availability) {
      properties.deleteProperty(AVAILABILITY_CACHE_PROPERTY);
      return null;
    }

    return stored.availability;
  } catch (error) {
    properties.deleteProperty(AVAILABILITY_CACHE_PROPERTY);
    return null;
  }
}

function storeAvailability_(availability) {
  const storedValue = JSON.stringify({
    expiresAt: Date.now() + (AVAILABILITY_CACHE_SECONDS * 1000),
    availability
  });

  try {
    PropertiesService.getScriptProperties().setProperty(AVAILABILITY_CACHE_PROPERTY, storedValue);
  } catch (error) {
    console.warn(`Unable to persist availability cache: ${error.message}`);
  }
}

function filterAvailabilityByItems_(availability, targetItemIds) {
  const itemIds = normalizeItemIds_(Array.isArray(targetItemIds) ? targetItemIds.join(",") : targetItemIds);

  if (!itemIds.length) {
    return availability;
  }

  const requestedLabels = toSet_(itemIds.map(getItemLabel_));
  const bookedItemsByDate = {};
  const pendingReservationsByDate = {};

  Object.keys(availability.bookedItemsByDate || {}).forEach((date) => {
    const matchingItems = (availability.bookedItemsByDate[date] || [])
      .filter((label) => requestedLabels[label]);

    if (matchingItems.length) {
      bookedItemsByDate[date] = matchingItems;
    }
  });

  Object.keys(availability.pendingReservationsByDate || {}).forEach((date) => {
    const matchingReservations = (availability.pendingReservationsByDate[date] || [])
      .map((reservation) => {
        const matchingItems = (reservation.items || []).filter((label) => requestedLabels[label]);

        return matchingItems.length
          ? Object.assign({}, reservation, { items: matchingItems })
          : null;
      })
      .filter(Boolean);

    if (matchingReservations.length) {
      pendingReservationsByDate[date] = matchingReservations;
    }
  });

  return { bookedItemsByDate, pendingReservationsByDate };
}

function clearAvailabilityCache_() {
  CacheService.getScriptCache().removeAll(getAvailabilityCacheKeys_());
  PropertiesService.getScriptProperties().deleteProperty(AVAILABILITY_CACHE_PROPERTY);
}

function getAvailabilityCacheKeys_() {
  const keys = [buildAvailabilityCacheKey_([])];
  const itemCount = KNOWN_ITEM_IDS.length;

  for (let mask = 1; mask < (1 << itemCount); mask += 1) {
    const itemIds = KNOWN_ITEM_IDS.filter((itemId, index) => mask & (1 << index));
    keys.push(buildAvailabilityCacheKey_(itemIds));
  }

  return keys;
}

function buildAvailabilityCacheKey_(targetItemIds) {
  const itemIds = normalizeItemIds_(Array.isArray(targetItemIds) ? targetItemIds.join(",") : targetItemIds).sort();
  return `availability:${itemIds.join("|") || "all"}`;
}

function getAvailabilityByDate_(targetItemIds) {
  const bookedItemsByDate = {};
  const pendingReservationsByDate = {};
  const sheet = getReservationSheet_({ skipFormat: true });

  if (sheet.getLastRow() < 2) {
    return { bookedItemsByDate, pendingReservationsByDate };
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(canonicalHeader_);
  const indexes = buildHeaderIndex_(headers);
  const requestedItemSet = toSet_(targetItemIds || []);
  const shouldFilterByItem = Object.keys(requestedItemSet).length > 0;

  values.slice(1).forEach((row) => {
    const status = getCell_(row, indexes, "狀態");
    const reservationId = getCell_(row, indexes, "預約編號");

    if (reservationId.indexOf("TEST-") === 0 || isCanceled_(status)) {
      return;
    }

    const rowItemIds = getItemIdsFromRow_(row, indexes);
    const overlapItemIds = shouldFilterByItem
      ? rowItemIds.filter((itemId) => requestedItemSet[itemId])
      : rowItemIds;

    if (!overlapItemIds.length) {
      return;
    }

    if (isPending_(status)) {
      const entry = {
        reservationId,
        createdAt: normalizeDateTimeValue_(row[indexes["建立時間"]]),
        createdAtLabel: formatPendingCreatedAt_(row[indexes["建立時間"]]),
        status: status || "待定",
        items: overlapItemIds.map(getItemLabel_)
      };

      getDatesFromRow_(row, indexes).forEach((date) => {
        addPendingReservation_(pendingReservationsByDate, date, entry);
      });

      return;
    }

    if (isConfirmed_(status)) {
      getDatesFromRow_(row, indexes).forEach((date) => {
        overlapItemIds.forEach((itemId) => {
          addBookedItemLabel_(bookedItemsByDate, date, getItemLabel_(itemId));
        });
      });
    }
  });

  Object.keys(pendingReservationsByDate).forEach((date) => {
    pendingReservationsByDate[date].sort(comparePendingReservation_);
  });

  return { bookedItemsByDate, pendingReservationsByDate };
}

function getBookedItemsByDate_(targetItemIds) {
  const bookedItemsByDate = {};
  const sheet = getReservationSheet_({ skipFormat: true });

  if (sheet.getLastRow() < 2) {
    return bookedItemsByDate;
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(canonicalHeader_);
  const indexes = buildHeaderIndex_(headers);
  const requestedItemSet = toSet_(targetItemIds || []);
  const shouldFilterByItem = Object.keys(requestedItemSet).length > 0;

  values.slice(1).forEach((row) => {
    const status = getCell_(row, indexes, "狀態");
    const reservationId = getCell_(row, indexes, "預約編號");

    if (reservationId.indexOf("TEST-") === 0 || isCanceled_(status)) {
      return;
    }

    if (!isConfirmed_(status)) {
      return;
    }

    const rowItemIds = getItemIdsFromRow_(row, indexes);
    const overlapItemIds = shouldFilterByItem
      ? rowItemIds.filter((itemId) => requestedItemSet[itemId])
      : rowItemIds;

    if (!overlapItemIds.length) {
      return;
    }

    getDatesFromRow_(row, indexes).forEach((date) => {
      overlapItemIds.forEach((itemId) => {
        addBookedItemLabel_(bookedItemsByDate, date, getItemLabel_(itemId));
      });
    });
  });

  return bookedItemsByDate;
}

function getPendingReservationsByDate_(targetItemIds) {
  const pendingReservationsByDate = {};
  const sheet = getReservationSheet_({ skipFormat: true });

  if (sheet.getLastRow() < 2) {
    return pendingReservationsByDate;
  }

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(canonicalHeader_);
  const indexes = buildHeaderIndex_(headers);
  const requestedItemSet = toSet_(targetItemIds || []);
  const shouldFilterByItem = Object.keys(requestedItemSet).length > 0;

  values.slice(1).forEach((row) => {
    const status = getCell_(row, indexes, "狀態");
    const reservationId = getCell_(row, indexes, "預約編號");

    if (reservationId.indexOf("TEST-") === 0 || !isPending_(status)) {
      return;
    }

    const rowItemIds = getItemIdsFromRow_(row, indexes);
    const overlapItemIds = shouldFilterByItem
      ? rowItemIds.filter((itemId) => requestedItemSet[itemId])
      : rowItemIds;

    if (!overlapItemIds.length) {
      return;
    }

    const entry = {
      reservationId,
      createdAt: normalizeDateTimeValue_(row[indexes["建立時間"]]),
      createdAtLabel: formatPendingCreatedAt_(row[indexes["建立時間"]]),
      status: status || "待定",
      items: overlapItemIds.map(getItemLabel_)
    };

    getDatesFromRow_(row, indexes).forEach((date) => {
      addPendingReservation_(pendingReservationsByDate, date, entry);
    });
  });

  Object.keys(pendingReservationsByDate).forEach((date) => {
    pendingReservationsByDate[date].sort(comparePendingReservation_);
  });

  return pendingReservationsByDate;
}

function addPendingReservation_(pendingReservationsByDate, date, entry) {
  if (!pendingReservationsByDate[date]) {
    pendingReservationsByDate[date] = [];
  }

  if (!pendingReservationsByDate[date].some((reservation) => reservation.reservationId === entry.reservationId)) {
    pendingReservationsByDate[date].push(entry);
  }
}

function comparePendingReservation_(first, second) {
  return String(first.createdAt || "").localeCompare(String(second.createdAt || ""));
}

function addBookedItemLabel_(bookedItemsByDate, date, label) {
  if (!bookedItemsByDate[date]) {
    bookedItemsByDate[date] = [];
  }

  if (label && !bookedItemsByDate[date].includes(label)) {
    bookedItemsByDate[date].push(label);
  }
}

function getBookedDateSet_(targetItemIds, sheet, headers) {
  const bookedDates = {};
  const reservationSheet = sheet || getReservationSheet_({ skipFormat: true });

  if (reservationSheet.getLastRow() < 2) {
    return bookedDates;
  }

  const values = reservationSheet.getDataRange().getValues();
  const reservationHeaders = headers || values[0].map(canonicalHeader_);
  const indexes = buildHeaderIndex_(reservationHeaders);
  const requestedItemSet = toSet_(targetItemIds || []);
  const shouldFilterByItem = Object.keys(requestedItemSet).length > 0;

  values.slice(1).forEach((row) => {
    const status = getCell_(row, indexes, "狀態");
    const reservationId = getCell_(row, indexes, "預約編號");

    if (reservationId.indexOf("TEST-") === 0 || isCanceled_(status)) {
      return;
    }

    if (!isConfirmed_(status)) {
      return;
    }

    const rowItemIds = getItemIdsFromRow_(row, indexes);

    if (shouldFilterByItem && !hasItemOverlap_(rowItemIds, requestedItemSet)) {
      return;
    }

    getDatesFromRow_(row, indexes).forEach((date) => {
      bookedDates[date] = true;
    });
  });

  return bookedDates;
}

function getItemIdsFromRow_(row, indexes) {
  const explicitIds = normalizeItemIds_(getCell_(row, indexes, "物品 ID"));

  if (explicitIds.length) {
    return explicitIds;
  }

  const itemText = [
    getCell_(row, indexes, "租借物品"),
    getCell_(row, indexes, "手機型號"),
    getCell_(row, indexes, "容量")
  ].join(" ").toLowerCase();
  const inferred = {};

  if (/200mm/.test(itemText)) {
    inferred[ITEM_LENS_200] = true;
  }

  if (/400mm|g2\s*ultra/.test(itemText) || (/g2|增距/.test(itemText) && !/200mm/.test(itemText))) {
    inferred[ITEM_LENS] = true;
  }

  if (/vivo|x300/.test(itemText)) {
    inferred[ITEM_PHONE] = true;
  }

  if (/ray.?ban|meta|智慧眼鏡|方框/i.test(itemText)) {
    inferred[ITEM_RAYBAN] = true;
  }

  if (!Object.keys(inferred).length && getCell_(row, indexes, "手機型號")) {
    inferred[ITEM_PHONE] = true;
  }

  return Object.keys(inferred);
}

function getDatesFromRow_(row, indexes) {
  const selectedDates = getCell_(row, indexes, "租借日期");

  if (selectedDates) {
    return normalizeDateList_(selectedDates.split(/[,，\s]+/));
  }

  const start = normalizeDateValue_(getCell_(row, indexes, "租借開始日期"));
  const end = normalizeDateValue_(getCell_(row, indexes, "租借結束日期"));

  if (!start || !end) {
    return [];
  }

  return expandDateRange_(start, end);
}

function getRequestedDates_(data) {
  const selectedDates = normalizeDateList_(text_(data.selectedDates).split(/[,，\s]+/));

  if (selectedDates.length) {
    return selectedDates;
  }

  return expandDateRange_(text_(data.rentalStart), text_(data.rentalEnd));
}

function getRequestedItemIds_(data) {
  const rawValue = text_(data.selectedItems || data.items || data.itemIds || data.model || data.modelName);
  return normalizeItemIds_(rawValue);
}

function normalizeItemIds_(value) {
  const itemSet = {};

  text_(value).split(/[,，\s]+/).forEach((itemId) => {
    if (itemId === "single-vivo-x300-ultra" || itemId === ITEM_PHONE) {
      itemSet[ITEM_PHONE] = true;
    }

    if (itemId === "single-g2-ultra-400mm" || itemId === ITEM_LENS) {
      itemSet[ITEM_LENS] = true;
    }

    if (itemId === "single-g2-200mm" || itemId === ITEM_LENS_200) {
      itemSet[ITEM_LENS_200] = true;
    }

    if (itemId === "single-ray-ban-meta" || itemId === ITEM_RAYBAN) {
      itemSet[ITEM_RAYBAN] = true;
    }

    if (itemId === "combo-vivo-g2") {
      itemSet[ITEM_PHONE] = true;
      itemSet[ITEM_LENS] = true;
    }

    if (itemId === "combo-vivo-g2-200mm") {
      itemSet[ITEM_PHONE] = true;
      itemSet[ITEM_LENS_200] = true;
    }
  });

  return KNOWN_ITEM_IDS.filter((itemId) => itemSet[itemId]);
}

function validate_(data, requestedDates, requestedItemIds) {
  const requiredFields = [
    { label: "姓名", value: data.customerName },
    { label: "電話", value: data.phone },
    { label: "thread 帳號", value: data.threadAccount || data.lineId }
  ];

  requiredFields.forEach((field) => {
    if (!text_(field.value)) {
      throw new Error(`缺少必要欄位：${field.label}`);
    }
  });

  if (!requestedItemIds.length) {
    throw new Error("請至少選擇一項租借物品。");
  }

  if (!requestedDates.length) {
    throw new Error("請至少選擇一天租借日期。");
  }

  validateMinimumRentalDays_(
    requestedDates,
    requestedItemIds,
    data.rentalPackage || data.itemNames || data.modelName
  );

  requestedDates.forEach((date) => {
    if (!isValidDateString_(date)) {
      throw new Error(`日期格式不正確：${date}`);
    }
  });

  validateStandaloneLensOpenDates_(requestedDates, requestedItemIds);
}

function validateStandaloneLensOpenDates_(requestedDates, requestedItemIds) {
  const itemSet = toSet_(requestedItemIds || []);
  const hasStandaloneLens = getSelectedLensItemIds_(itemSet).length > 0 && !itemSet[ITEM_PHONE];

  if (!hasStandaloneLens) {
    return;
  }

  const today = new Date(`${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd")}T00:00:00`);
  const openThroughDate = new Date(today);
  openThroughDate.setDate(openThroughDate.getDate() + STANDALONE_LENS_OPEN_WINDOW_DAYS);
  const datesRequiringPhoneRental = requestedDates.filter((date) => new Date(`${date}T00:00:00`) > openThroughDate);

  if (!datesRequiringPhoneRental.length) {
    return;
  }

  const phoneBookedItemsByDate = getCachedAvailabilityByDate_([ITEM_PHONE]).bookedItemsByDate || {};
  const waitingOpenDate = datesRequiringPhoneRental.find((date) => !(phoneBookedItemsByDate[date] || []).length);

  if (waitingOpenDate) {
    throw new Error(`${formatStandaloneLensDateLabel_(waitingOpenDate)} 待開放。滿足任一條件才開放單租增距鏡：手機已出租，或距離租借日期7天內。`);
  }
}

function formatStandaloneLensDateLabel_(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  return `${date.getMonth() + 1}/${date.getDate()}(週${weekdays[date.getDay()]})`;
}

function validateMinimumRentalDays_(requestedDates, requestedItemIds, rentalPackageText) {
  if (requestedDates.length >= MINIMUM_SINGLE_RENTAL_DAYS) {
    return;
  }

  const itemSet = toSet_(requestedItemIds || []);
  const comboLensItemId = getSelectedComboLensItemId_(itemSet, rentalPackageText);
  const standaloneLensItemId = getSelectedLensItemIds_(itemSet)
    .find((itemId) => itemId !== comboLensItemId);
  const hasRayBan = requestedItemIds.indexOf(ITEM_RAYBAN) !== -1;

  if (standaloneLensItemId && !comboLensItemId) {
    const lensTitle = standaloneLensItemId === ITEM_LENS_200 ? "G2 增距鏡" : "G2 Ultra 增距鏡";
    throw new Error(`[單租] ${lensTitle} 此物品單租至少需租借 ${MINIMUM_SINGLE_RENTAL_DAYS} 天`);
  }

  if (hasRayBan && requestedItemIds.length === 1) {
    throw new Error(`[單租] Ray-Ban Meta 智慧眼鏡 此物品單租至少需租借 ${MINIMUM_SINGLE_RENTAL_DAYS} 天`);
  }
}

function expandDateRange_(startValue, endValue) {
  const start = normalizeDateValue_(startValue);
  const end = normalizeDateValue_(endValue);

  if (!isValidDateString_(start) || !isValidDateString_(end)) {
    return [];
  }

  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);

  if (endDate < startDate) {
    return [];
  }

  const dates = [];
  const cursor = new Date(startDate);

  while (cursor <= endDate && dates.length < 370) {
    dates.push(formatDate_(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
}

function normalizeDateList_(dates) {
  const dateSet = {};

  dates.forEach((date) => {
    const normalized = normalizeDateValue_(date);

    if (isValidDateString_(normalized)) {
      dateSet[normalized] = true;
    }
  });

  return Object.keys(dateSet).sort();
}

function normalizeDateValue_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }

  return text_(value).slice(0, 10);
}

function normalizeDateTimeValue_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd'T'HH:mm:ss");
  }

  return text_(value);
}

function formatPendingCreatedAt_(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "MM/dd HH:mm");
  }

  const parsedDate = new Date(text_(value));

  if (!Number.isNaN(parsedDate.getTime())) {
    return Utilities.formatDate(parsedDate, Session.getScriptTimeZone(), "MM/dd HH:mm");
  }

  return text_(value);
}

function isValidDateString_(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value || "");
}

function formatDate_(date) {
  return Utilities.formatDate(date, Session.getScriptTimeZone(), "yyyy-MM-dd");
}

function buildHeaderIndex_(headers) {
  const indexes = {};

  headers.forEach((header, index) => {
    if (indexes[header] === undefined) {
      indexes[header] = index;
    }
  });

  return indexes;
}

function getCell_(row, indexes, header) {
  const index = indexes[header];
  return index === undefined ? "" : text_(row[index]);
}

function hasItemOverlap_(rowItemIds, requestedItemSet) {
  return rowItemIds.some((itemId) => requestedItemSet[itemId]);
}

function toSet_(values) {
  const set = {};

  values.forEach((value) => {
    set[value] = true;
  });

  return set;
}

function getItemLabel_(itemId) {
  return ITEM_LABELS[itemId] || "已預約品項";
}

function isCanceled_(status) {
  return /取消|已取消|cancel/i.test(text_(status));
}

function isPending_(status) {
  return /新預約|待確認|待定|pending/i.test(text_(status));
}

function isConfirmed_(status) {
  return !isCanceled_(status) && !isPending_(status);
}

function canonicalHeader_(value) {
  const header = String(value || "").trim();
  const aliases = {
    "LINE": "thread 帳號",
    "LINE ID": "thread 帳號",
    "Line ID": "thread 帳號",
    "lineId": "thread 帳號",
    "LINEID": "thread 帳號",
    "Thread": "thread 帳號",
    "Threads": "thread 帳號",
    "thread": "thread 帳號",
    "電話號碼": "電話",
    "客人姓名": "姓名",
    "租金": "每日租金",
    "租金/日": "每日租金",
    "每日租金/日": "每日租金",
    "總租金": "預估租金",
    "預估總租金": "預估租金",
    "已付訂金": "已付定金",
    "取機費用": "取機加價",
    "還機費用": "還機加價",
    "取件地點": "取機地點",
    "還件地點": "還機地點"
  };

  return aliases[header] || header;
}

function valueOrBlank_(rowData, header) {
  if (!Object.prototype.hasOwnProperty.call(rowData, header)) {
    return "";
  }

  const value = rowData[header];

  if (typeof value !== "string") {
    return value;
  }

  return isGeneratedFeeHeader_(header) ? plainText_(value) : text_(value);
}

function isGeneratedFeeHeader_(header) {
  return header === "取機加價" || header === "還機加價";
}

function text_(value) {
  const stringValue = value === null || value === undefined ? "" : String(value).trim();

  if (/^[=+\-@]/.test(stringValue)) {
    return `'${stringValue}`;
  }

  return stringValue;
}

function plainText_(value) {
  return value === null || value === undefined ? "" : String(value).trim();
}

function number_(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : "";
  }

  const normalizedValue = plainText_(value)
      .replace(/^'/, "")
      .replace(/,/g, "");
  const numberMatches = normalizedValue.match(/-?\d+(?:\.\d+)?/g);

  if (!numberMatches || !numberMatches.length) {
    return "";
  }

  const numberValue = Number(numberMatches[numberMatches.length - 1]);
  return Number.isFinite(numberValue) ? numberValue : "";
}

function output_(payload, callback) {
  const callbackName = text_(callback);

  if (/^[A-Za-z_$][\w.$]*$/.test(callbackName)) {
    return javascript_(`${callbackName}(${JSON.stringify(payload)});`);
  }

  return json_(payload);
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function javascript_(source) {
  return ContentService.createTextOutput(source).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function html_(title, message) {
  const sheetUrl = `https://docs.google.com/spreadsheets/d/${FALLBACK_SPREADSHEET_ID}/edit`;
  const safeTitle = escapeHtml_(title);
  const safeMessage = escapeHtml_(message);
  return HtmlService.createHtmlOutput(`
    <!doctype html>
    <html>
      <head>
        <base target="_top">
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body {
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: #f8fafc;
            color: #0f172a;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          main {
            width: min(520px, calc(100vw - 32px));
            padding: 28px;
            border: 1px solid #dbe3ee;
            border-radius: 14px;
            background: #ffffff;
            box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
          }
          h1 {
            margin: 0 0 14px;
            font-size: 22px;
          }
          p {
            white-space: pre-line;
            line-height: 1.65;
          }
          a {
            display: inline-block;
            margin-top: 14px;
            color: #1d4ed8;
            font-weight: 700;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>${safeTitle}</h1>
          <p>${safeMessage}</p>
          <a href="${sheetUrl}">回到手機租借預約資料</a>
        </main>
      </body>
    </html>
  `);
}

function escapeHtml_(value) {
  return plainText_(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
