const STORAGE_KEY = "supply-chain-traceability-demo-v1";
const ZERO_HASH = "0".repeat(64);
const DIFFICULTY_PREFIX = "00";

const roles = {
  FARM: "Nông trại",
  INSPECTOR: "Kiểm định",
  WAREHOUSE: "Kho lưu trữ",
  TRANSPORTER: "Vận chuyển",
  RETAILER: "Siêu thị",
  REGULATOR: "Cơ quan quản lý"
};

const eventTypes = {
  FARM_CREATED: {
    label: "Tạo lô hàng",
    role: "FARM",
    nextStatus: "CREATED",
    step: "farm"
  },
  INSPECTION_PASSED: {
    label: "Kiểm định đạt chuẩn",
    role: "INSPECTOR",
    nextStatus: "INSPECTED",
    step: "inspection"
  },
  INSPECTION_FAILED: {
    label: "Kiểm định không đạt",
    role: "INSPECTOR",
    nextStatus: "WARNING",
    step: "inspection"
  },
  WAREHOUSE_IN: {
    label: "Nhập kho bảo quản",
    role: "WAREHOUSE",
    nextStatus: "STORED",
    step: "warehouse"
  },
  TEMPERATURE_WARNING: {
    label: "Cảnh báo nhiệt độ",
    role: "WAREHOUSE",
    nextStatus: "WARNING",
    step: "warehouse"
  },
  SHIPMENT_STARTED: {
    label: "Bắt đầu vận chuyển",
    role: "TRANSPORTER",
    nextStatus: "IN_TRANSIT",
    step: "transport"
  },
  SHIPMENT_RECEIVED: {
    label: "Giao hàng thành công",
    role: "TRANSPORTER",
    nextStatus: "DELIVERED",
    step: "transport"
  },
  RETAIL_READY: {
    label: "Lên kệ tại siêu thị",
    role: "RETAILER",
    nextStatus: "DELIVERED",
    step: "retail"
  },
  RECALLED: {
    label: "Thu hồi lô hàng",
    role: "REGULATOR",
    nextStatus: "RECALLED",
    step: "retail"
  }
};

const statusLabels = {
  CREATED: "Mới tạo",
  INSPECTED: "Đã kiểm định",
  STORED: "Đang bảo quản",
  IN_TRANSIT: "Đang vận chuyển",
  DELIVERED: "Đã đến siêu thị",
  WARNING: "Cảnh báo",
  RECALLED: "Thu hồi"
};

const processSteps = [
  { key: "farm", label: "Nông trại", detail: "Tạo lô, ngày thu hoạch" },
  { key: "inspection", label: "Kiểm định", detail: "Chứng nhận chất lượng" },
  { key: "warehouse", label: "Kho lưu trữ", detail: "Nhiệt độ, độ ẩm, nhập kho" },
  { key: "transport", label: "Vận chuyển", detail: "Giao nhận, điều kiện bảo quản" },
  { key: "retail", label: "Siêu thị", detail: "Lên kệ và truy xuất QR" }
];

const seedEvents = [
  {
    batch: {
      batchId: "XOAI-ST-2026-001",
      productName: "Xoài cát Hòa Lộc",
      variety: "Loại 1 - GlobalGAP",
      farmName: "HTX Nông sản Sông Hậu",
      origin: "Kế Sách, Sóc Trăng",
      harvestDate: "2026-05-14",
      quantityKg: 520
    },
    events: [
      {
        eventType: "FARM_CREATED",
        role: "FARM",
        actorName: "HTX Nông sản Sông Hậu",
        location: "Kế Sách, Sóc Trăng",
        timestamp: "2026-05-14T01:30:00.000Z",
        temperature: "",
        documentRef: "nhat-ky-canh-tac-xoai-001.pdf",
        note: "Lô xoài được thu hoạch sáng sớm, đã ghi nhật ký canh tác và phân loại ban đầu."
      },
      {
        eventType: "INSPECTION_PASSED",
        role: "INSPECTOR",
        actorName: "Trung tâm kiểm định nông sản Mekong",
        location: "Cần Thơ",
        timestamp: "2026-05-14T07:15:00.000Z",
        temperature: "",
        documentRef: "cert-xoai-001.pdf",
        note: "Kết quả kiểm định đạt chuẩn an toàn thực phẩm, đủ điều kiện phân phối."
      },
      {
        eventType: "WAREHOUSE_IN",
        role: "WAREHOUSE",
        actorName: "Kho lạnh Mekong Fresh",
        location: "Bình Chánh, TP.HCM",
        timestamp: "2026-05-14T13:40:00.000Z",
        temperature: "9.2",
        documentRef: "warehouse-xoai-001.log",
        note: "Nhập kho lạnh, nhiệt độ bảo quản nằm trong ngưỡng cho phép."
      },
      {
        eventType: "SHIPMENT_STARTED",
        role: "TRANSPORTER",
        actorName: "Mekong Express Logistics",
        location: "Bình Chánh, TP.HCM",
        timestamp: "2026-05-15T00:20:00.000Z",
        temperature: "9.6",
        documentRef: "shipment-xoai-001.json",
        note: "Xe lạnh bắt đầu giao hàng đến hệ thống siêu thị."
      },
      {
        eventType: "RETAIL_READY",
        role: "RETAILER",
        actorName: "Siêu thị An Tâm",
        location: "Quận 7, TP.HCM",
        timestamp: "2026-05-15T05:25:00.000Z",
        temperature: "10.1",
        documentRef: "retail-xoai-001.pdf",
        note: "Siêu thị nhận hàng, số lượng khớp với phiếu giao và sản phẩm được lên kệ."
      }
    ]
  },
  {
    batch: {
      batchId: "CA-PHE-LD-2026-009",
      productName: "Cà phê Arabica",
      variety: "Rang mộc - Lâm Đồng",
      farmName: "Trang trại Cầu Đất Xanh",
      origin: "Cầu Đất, Lâm Đồng",
      harvestDate: "2026-05-20",
      quantityKg: 300
    },
    events: [
      {
        eventType: "FARM_CREATED",
        role: "FARM",
        actorName: "Trang trại Cầu Đất Xanh",
        location: "Cầu Đất, Lâm Đồng",
        timestamp: "2026-05-20T02:00:00.000Z",
        temperature: "",
        documentRef: "nhat-ky-ca-phe-009.pdf",
        note: "Lô cà phê được thu hoạch và sơ chế ướt trong ngày."
      },
      {
        eventType: "INSPECTION_PASSED",
        role: "INSPECTOR",
        actorName: "Trung tâm chất lượng Lâm Đồng",
        location: "Đà Lạt, Lâm Đồng",
        timestamp: "2026-05-21T03:10:00.000Z",
        temperature: "",
        documentRef: "cert-ca-phe-009.pdf",
        note: "Độ ẩm và chỉ tiêu chất lượng đạt yêu cầu."
      },
      {
        eventType: "WAREHOUSE_IN",
        role: "WAREHOUSE",
        actorName: "Kho Đà Lạt Cold Chain",
        location: "Đà Lạt, Lâm Đồng",
        timestamp: "2026-05-21T09:35:00.000Z",
        temperature: "18.4",
        documentRef: "warehouse-ca-phe-009.log",
        note: "Bảo quản trong kho khô, độ ẩm được giám sát định kỳ."
      }
    ]
  },
  {
    batch: {
      batchId: "RAU-DL-2026-021",
      productName: "Rau xà lách thủy canh",
      variety: "Đóng gói 250g",
      farmName: "Farm Xanh Đà Lạt",
      origin: "Đơn Dương, Lâm Đồng",
      harvestDate: "2026-05-26",
      quantityKg: 180
    },
    events: [
      {
        eventType: "FARM_CREATED",
        role: "FARM",
        actorName: "Farm Xanh Đà Lạt",
        location: "Đơn Dương, Lâm Đồng",
        timestamp: "2026-05-26T00:45:00.000Z",
        temperature: "",
        documentRef: "nhat-ky-rau-021.pdf",
        note: "Rau được thu hoạch, đóng gói và dán mã truy xuất."
      },
      {
        eventType: "INSPECTION_PASSED",
        role: "INSPECTOR",
        actorName: "Trung tâm kiểm nghiệm Đà Lạt",
        location: "Đà Lạt, Lâm Đồng",
        timestamp: "2026-05-26T03:20:00.000Z",
        temperature: "",
        documentRef: "cert-rau-021.pdf",
        note: "Mẫu kiểm nghiệm đạt tiêu chuẩn về dư lượng thuốc bảo vệ thực vật."
      },
      {
        eventType: "TEMPERATURE_WARNING",
        role: "WAREHOUSE",
        actorName: "Kho lạnh Đà Lạt",
        location: "Đà Lạt, Lâm Đồng",
        timestamp: "2026-05-26T10:10:00.000Z",
        temperature: "15.8",
        documentRef: "temp-warning-rau-021.log",
        note: "Nhiệt độ vượt ngưỡng 30 phút, hệ thống ghi cảnh báo để cơ quan quản lý kiểm tra."
      }
    ]
  }
];

const state = {
  chain: [],
  batches: {},
  selectedBatchId: "",
  activeTab: "dashboard",
  validation: { ok: true, errors: [] }
};

const elements = {};

document.addEventListener("DOMContentLoaded", init);

async function init() {
  cacheElements();
  bindEvents();
  hydrateSelects();

  const restored = loadState();
  if (restored) {
    state.chain = restored.chain || [];
    state.batches = restored.batches || {};
    state.selectedBatchId = restored.selectedBatchId || firstBatchId();
  } else {
    await resetDemo(false);
  }

  state.selectedBatchId = state.selectedBatchId || firstBatchId();
  state.validation = await validateChain();
  renderAll();
}

function cacheElements() {
  elements.chainHealth = document.getElementById("chainHealth");
  elements.metricsGrid = document.getElementById("metricsGrid");
  elements.selectedBatchTitle = document.getElementById("selectedBatchTitle");
  elements.batchSummary = document.getElementById("batchSummary");
  elements.processMap = document.getElementById("processMap");
  elements.batchTableBody = document.getElementById("batchTableBody");
  elements.eventBatchSelect = document.getElementById("eventBatchSelect");
  elements.roleSelect = document.getElementById("roleSelect");
  elements.eventTypeSelect = document.getElementById("eventTypeSelect");
  elements.traceInput = document.getElementById("traceInput");
  elements.qrCard = document.getElementById("qrCard");
  elements.traceDetail = document.getElementById("traceDetail");
  elements.traceTimeline = document.getElementById("traceTimeline");
  elements.validationBox = document.getElementById("validationBox");
  elements.ledgerList = document.getElementById("ledgerList");
  elements.toast = document.getElementById("toast");
}

function bindEvents() {
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });

  document.querySelectorAll("[data-go-tab]").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.goTab));
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => resetDemo(true));
  document.getElementById("validateBtn").addEventListener("click", async () => {
    state.validation = await validateChain();
    renderValidation();
    renderHealth();
    showToast(state.validation.ok ? "Chuỗi hợp lệ, các hash đều khớp." : "Phát hiện blockchain không hợp lệ.");
  });
  document.getElementById("tamperBtn").addEventListener("click", tamperWithChain);

  document.getElementById("createBatchForm").addEventListener("submit", handleCreateBatch);
  document.getElementById("addEventForm").addEventListener("submit", handleAddEvent);
  document.getElementById("traceBtn").addEventListener("click", handleTrace);
  elements.traceInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleTrace();
    }
  });

  elements.roleSelect.addEventListener("change", renderEventTypeOptions);
}

function hydrateSelects() {
  elements.roleSelect.innerHTML = Object.entries(roles)
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");
  renderEventTypeOptions();
}

function renderEventTypeOptions() {
  const role = elements.roleSelect.value || "FARM";
  const options = Object.entries(eventTypes)
    .filter(([, config]) => config.role === role && config.role !== "FARM")
    .map(([value, config]) => `<option value="${value}">${config.label}</option>`)
    .join("");

  elements.eventTypeSelect.innerHTML = options || `<option value="">Không có sự kiện</option>`;
}

async function resetDemo(withToast) {
  state.chain = [];
  state.batches = {};
  state.selectedBatchId = "";

  const genesis = await mineBlock({
    index: 0,
    previousHash: ZERO_HASH,
    timestamp: "2026-05-01T00:00:00.000Z",
    data: {
      type: "GENESIS",
      note: "Supply chain traceability demo ledger"
    }
  });
  state.chain.push(genesis);

  for (const sample of seedEvents) {
    await createSeedBatch(sample.batch, sample.events);
  }

  state.selectedBatchId = firstBatchId();
  state.validation = await validateChain();
  saveState();
  renderAll();

  if (withToast) {
    showToast("Đã khởi tạo lại dữ liệu demo.");
  }
}

async function createSeedBatch(batch, events) {
  state.batches[batch.batchId] = {
    ...batch,
    status: "CREATED",
    createdAt: events[0].timestamp,
    events: []
  };

  for (const event of events) {
    await appendTraceEvent(batch.batchId, event);
  }
}

async function handleCreateBatch(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const batchId = normalizeBatchId(form.get("batchId"));

  if (state.batches[batchId]) {
    showToast("Mã lô hàng đã tồn tại.");
    return;
  }

  const batch = {
    batchId,
    productName: clean(form.get("productName")),
    variety: clean(form.get("variety")),
    farmName: clean(form.get("farmName")),
    origin: clean(form.get("origin")),
    harvestDate: clean(form.get("harvestDate")),
    quantityKg: Number(form.get("quantityKg") || 0),
    status: "CREATED",
    createdAt: new Date().toISOString(),
    events: []
  };

  state.batches[batchId] = batch;
  await appendTraceEvent(batchId, {
    eventType: "FARM_CREATED",
    role: "FARM",
    actorName: batch.farmName,
    location: batch.origin,
    timestamp: new Date().toISOString(),
    temperature: "",
    documentRef: `farm-log-${batchId}.pdf`,
    note: clean(form.get("note")) || "Nông trại tạo lô hàng và ghi nhận thông tin ban đầu."
  });

  state.selectedBatchId = batchId;
  event.currentTarget.reset();
  document.getElementById("newBatchId").value = suggestBatchId();
  state.validation = await validateChain();
  saveState();
  renderAll();
  switchTab("trace");
  showToast("Đã tạo lô hàng và block đầu tiên.");
}

async function handleAddEvent(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const batchId = form.get("batchId");
  const eventType = form.get("eventType");

  if (!state.batches[batchId] || !eventTypes[eventType]) {
    showToast("Dữ liệu sự kiện không hợp lệ.");
    return;
  }

  await appendTraceEvent(batchId, {
    eventType,
    role: form.get("role"),
    actorName: clean(form.get("actorName")),
    location: clean(form.get("location")),
    timestamp: new Date().toISOString(),
    temperature: clean(form.get("temperature")),
    documentRef: clean(form.get("documentRef")) || `event-${Date.now()}.json`,
    note: clean(form.get("note")) || eventTypes[eventType].label
  });

  state.selectedBatchId = batchId;
  event.currentTarget.reset();
  hydrateSelects();
  state.validation = await validateChain();
  saveState();
  renderAll();
  showToast("Đã ghi sự kiện mới vào blockchain.");
}

async function appendTraceEvent(batchId, input) {
  const batch = state.batches[batchId];
  const config = eventTypes[input.eventType];
  const baseEvent = {
    id: `EVT-${String(totalEvents() + 1).padStart(4, "0")}`,
    batchId,
    eventType: input.eventType,
    eventLabel: config.label,
    role: input.role,
    roleLabel: roles[input.role],
    actorName: input.actorName,
    location: input.location,
    timestamp: input.timestamp || new Date().toISOString(),
    temperature: input.temperature === "" || input.temperature == null ? null : Number(input.temperature),
    documentRef: input.documentRef || "",
    note: input.note || "",
    nextStatus: config.nextStatus
  };

  baseEvent.dataHash = await sha256(
    stableStringify({
      batchId: baseEvent.batchId,
      eventType: baseEvent.eventType,
      actorName: baseEvent.actorName,
      location: baseEvent.location,
      documentRef: baseEvent.documentRef,
      note: baseEvent.note,
      timestamp: baseEvent.timestamp
    })
  );

  const block = await mineBlock({
    index: state.chain.length,
    previousHash: state.chain[state.chain.length - 1].hash,
    timestamp: baseEvent.timestamp,
    data: {
      type: "TRACE_EVENT",
      event: baseEvent
    }
  });

  baseEvent.blockIndex = block.index;
  state.chain.push(block);
  batch.events.push(baseEvent);
  batch.status = baseEvent.nextStatus;
  batch.updatedAt = baseEvent.timestamp;
}

async function mineBlock({ index, previousHash, timestamp, data }) {
  let nonce = 0;
  let hash = "";
  const createdAt = timestamp || new Date().toISOString();

  while (true) {
    hash = await sha256(`${index}|${createdAt}|${previousHash}|${stableStringify(data)}|${nonce}`);
    if (hash.startsWith(DIFFICULTY_PREFIX)) {
      return {
        index,
        timestamp: createdAt,
        previousHash,
        data,
        nonce,
        hash
      };
    }
    nonce += 1;
  }
}

async function validateChain() {
  const errors = [];

  for (let i = 0; i < state.chain.length; i += 1) {
    const block = state.chain[i];
    const expectedPrevious = i === 0 ? ZERO_HASH : state.chain[i - 1].hash;
    const expectedHash = await sha256(
      `${block.index}|${block.timestamp}|${block.previousHash}|${stableStringify(block.data)}|${block.nonce}`
    );

    if (block.index !== i) {
      errors.push(`Block #${i}: index không đúng.`);
    }

    if (block.previousHash !== expectedPrevious) {
      errors.push(`Block #${i}: previousHash không khớp.`);
    }

    if (block.hash !== expectedHash) {
      errors.push(`Block #${i}: hash bi thay doi.`);
    }

    if (!block.hash.startsWith(DIFFICULTY_PREFIX)) {
      errors.push(`Block #${i}: nonce không đạt độ khó demo.`);
    }
  }

  return { ok: errors.length === 0, errors };
}

function renderAll() {
  renderHealth();
  renderBatchSelect();
  renderDashboard();
  renderTrace();
  renderValidation();
  renderLedger();
  document.getElementById("newBatchId").value ||= suggestBatchId();
}

function renderHealth() {
  elements.chainHealth.textContent = state.validation.ok ? "Blockchain hợp lệ" : "Blockchain bị sửa";
  elements.chainHealth.className = `health-pill ${state.validation.ok ? "ok" : "bad"}`;
}

function renderBatchSelect() {
  const options = Object.values(state.batches)
    .map((batch) => `<option value="${escapeHtml(batch.batchId)}">${escapeHtml(batch.batchId)} - ${escapeHtml(batch.productName)}</option>`)
    .join("");

  elements.eventBatchSelect.innerHTML = options;
  if (state.selectedBatchId) {
    elements.eventBatchSelect.value = state.selectedBatchId;
  }
}

function renderDashboard() {
  const batches = Object.values(state.batches);
  const selected = state.batches[state.selectedBatchId] || batches[0];

  elements.metricsGrid.innerHTML = [
    metricCard("Lô hàng", batches.length, "Đang được theo dõi"),
    metricCard("Sự kiện", totalEvents(), "Đã ghi vào blockchain"),
    metricCard("Block", state.chain.length, "Bao gồm genesis block"),
    metricCard("Cảnh báo", countWarnings(), "Cần kiểm tra thêm")
  ].join("");

  if (!selected) {
    return;
  }

  elements.selectedBatchTitle.textContent = `${selected.productName} (${selected.batchId})`;
  elements.batchSummary.innerHTML = [
    summaryItem("Mã lô", selected.batchId),
    summaryItem("Trạng thái", statusLabels[selected.status]),
    summaryItem("Nông trại", selected.farmName),
    summaryItem("Nguồn gốc", selected.origin),
    summaryItem("Ngày thu hoạch", formatDate(selected.harvestDate)),
    summaryItem("Khối lượng", `${selected.quantityKg} kg`)
  ].join("");

  renderProcessMap(selected);
  renderBatchTable(batches);
}

function renderProcessMap(batch) {
  const completedSteps = new Map();
  batch.events.forEach((event) => {
    const step = eventTypes[event.eventType].step;
    completedSteps.set(step, event);
  });

  const lastStep = batch.events.length ? eventTypes[batch.events[batch.events.length - 1].eventType].step : "";
  elements.processMap.innerHTML = processSteps
    .map((step, index) => {
      const event = completedSteps.get(step);
      const className = event ? (step.key === lastStep ? "active" : "done") : "";
      return `
        <div class="process-step ${className}">
          <div class="step-dot">${index + 1}</div>
          <div>
            <strong>${step.label}</strong>
            <span>${event ? escapeHtml(event.eventLabel) : step.detail}</span>
          </div>
          <time>${event ? formatDateTime(event.timestamp) : "-"}</time>
        </div>
      `;
    })
    .join("");
}

function renderBatchTable(batches) {
  elements.batchTableBody.innerHTML = batches
    .map((batch) => {
      return `
        <tr>
          <td><code>${escapeHtml(batch.batchId)}</code></td>
          <td>${escapeHtml(batch.productName)}</td>
          <td>${escapeHtml(batch.origin)}</td>
          <td>${statusPill(batch.status)}</td>
          <td>${batch.events.length}</td>
          <td><button class="ghost-button" type="button" data-select-batch="${escapeHtml(batch.batchId)}">Xem</button></td>
        </tr>
      `;
    })
    .join("");

  document.querySelectorAll("[data-select-batch]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedBatchId = button.dataset.selectBatch;
      saveState();
      renderAll();
      switchTab("trace");
    });
  });
}

function renderTrace() {
  const batch = state.batches[state.selectedBatchId] || Object.values(state.batches)[0];
  if (!batch) {
    elements.traceDetail.innerHTML = "";
    elements.traceTimeline.innerHTML = "";
    return;
  }

  elements.traceInput.value = batch.batchId;
  renderQr(batch);

  elements.traceDetail.innerHTML = `
    <div class="section-heading">
      <p class="eyebrow">Chi tiết lô hàng</p>
      <h2>${escapeHtml(batch.productName)}</h2>
    </div>
    <div class="trace-detail-grid">
      ${summaryItem("Mã lô", batch.batchId)}
      ${summaryItem("Trạng thái", statusLabels[batch.status])}
      ${summaryItem("Giống/phân loại", batch.variety)}
      ${summaryItem("Nông trại", batch.farmName)}
      ${summaryItem("Nguồn gốc", batch.origin)}
      ${summaryItem("Ngày thu hoạch", formatDate(batch.harvestDate))}
    </div>
  `;

  elements.traceTimeline.innerHTML = batch.events
    .map((event) => `
      <div class="timeline-item">
        <time>${formatDateTime(event.timestamp)}</time>
        <div>
          <strong>${escapeHtml(event.eventLabel)} - ${escapeHtml(event.roleLabel)}</strong>
          <span>${escapeHtml(event.actorName)} | ${escapeHtml(event.location)}</span>
          <span>${escapeHtml(event.note)}</span>
          <code class="hash-text">dataHash: ${event.dataHash}</code>
          <code class="hash-text">block: #${event.blockIndex}</code>
        </div>
      </div>
    `)
    .join("");
}

function renderQr(batch) {
  const seed = `${batch.batchId}-${batch.events[batch.events.length - 1]?.dataHash || ""}`;
  let cells = "";
  for (let i = 0; i < 289; i += 1) {
    const char = seed.charCodeAt(i % seed.length);
    const on = ((char + i * 7 + Math.floor(i / 17)) % 5) < 2;
    const finder = isFinderCell(i);
    cells += `<span class="${on || finder ? "on" : ""}"></span>`;
  }

  elements.qrCard.innerHTML = `
    <div class="qr-grid" aria-label="Mã QR mô phỏng">${cells}</div>
    <div class="qr-meta">
      <strong>${escapeHtml(batch.batchId)}</strong>
      <span>${escapeHtml(batch.productName)} | ${escapeHtml(batch.origin)}</span>
      <span>Hash mới nhất: ${(batch.events[batch.events.length - 1]?.dataHash || "").slice(0, 24)}...</span>
    </div>
  `;
}

function renderValidation() {
  elements.validationBox.className = `validation-box ${state.validation.ok ? "ok" : "bad"}`;
  elements.validationBox.innerHTML = state.validation.ok
    ? "Chuỗi hợp lệ: mỗi block đều giữ đúng hash, previousHash và nonce demo."
    : `Chuỗi không hợp lệ:<br>${state.validation.errors.map(escapeHtml).join("<br>")}`;
}

function renderLedger() {
  elements.ledgerList.innerHTML = state.chain
    .map((block) => {
      const event = block.data.event;
      const title = block.data.type === "GENESIS" ? "Genesis block" : `${event.eventLabel} - ${event.batchId}`;
      const actor = event ? `${event.actorName} (${event.roleLabel})` : "Hệ thống";
      return `
        <article class="block-card">
          <div class="block-index">#${block.index}</div>
          <div class="block-data">
            <h3>${escapeHtml(title)}</h3>
            <p><strong>Thời gian:</strong> ${formatDateTime(block.timestamp)}</p>
            <p><strong>Người ghi:</strong> ${escapeHtml(actor)}</p>
            <p><strong>Nonce:</strong> ${block.nonce}</p>
            <p class="hash-text"><strong>Previous:</strong> ${block.previousHash}</p>
            <p class="hash-text"><strong>Hash:</strong> ${block.hash}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleTrace() {
  const batchId = normalizeBatchId(elements.traceInput.value);
  if (!state.batches[batchId]) {
    showToast("Không tìm thấy mã lô hàng.");
    return;
  }

  state.selectedBatchId = batchId;
  saveState();
  renderAll();
}

async function tamperWithChain() {
  const target = state.chain.find((block) => block.data.type === "TRACE_EVENT");
  if (!target) {
    return;
  }

  target.data.event.note = `${target.data.event.note} [DU LIEU DA BI SUA]`;
  state.validation = await validateChain();
  saveState();
  renderAll();
  showToast("Đã sửa nội dung một block cũ để minh họa mất tính toàn vẹn.");
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `${tab}View`);
  });
}

function metricCard(label, value, detail) {
  return `
    <div class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <p>${detail}</p>
    </div>
  `;
}

function summaryItem(label, value) {
  return `
    <div class="summary-item">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(String(value || "-"))}</strong>
    </div>
  `;
}

function statusPill(status) {
  const className = status.toLowerCase().replace("_", "");
  return `<span class="status-pill ${className}">${escapeHtml(statusLabels[status] || status)}</span>`;
}

function firstBatchId() {
  return Object.keys(state.batches)[0] || "";
}

function totalEvents() {
  return Object.values(state.batches).reduce((sum, batch) => sum + batch.events.length, 0);
}

function countWarnings() {
  return Object.values(state.batches).filter((batch) => batch.status === "WARNING" || batch.status === "RECALLED").length;
}

function suggestBatchId() {
  const next = Object.keys(state.batches).length + 1;
  return `NONG-SAN-2026-${String(next).padStart(3, "0")}`;
}

function normalizeBatchId(value) {
  return clean(value).toUpperCase().replace(/\s+/g, "-");
}

function clean(value) {
  return String(value || "").trim();
}

function formatDate(value) {
  if (!value) {
    return "-";
  }
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(value));
}

function formatDateTime(value) {
  if (!value) {
    return "-";
  }
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }

  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }

  return `{${Object.keys(value)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
    .join(",")}}`;
}

async function sha256(input) {
  if (window.crypto && window.crypto.subtle) {
    const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
    return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  return sha256Fallback(input);
}

function sha256Fallback(input) {
  const ascii = unescape(encodeURIComponent(input));
  const words = [];
  const maxWord = Math.pow(2, 32);
  const hash = [];
  const k = [];
  const primeTable = {};
  let primeCounter = 0;

  for (let candidate = 2; primeCounter < 64; candidate += 1) {
    if (!primeTable[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        primeTable[i] = candidate;
      }
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      primeCounter += 1;
    }
  }

  let message = `${ascii}\x80`;
  while ((message.length % 64) - 56) {
    message += "\x00";
  }

  for (let i = 0; i < message.length; i += 1) {
    words[i >> 2] |= message.charCodeAt(i) << (((3 - i) % 4) * 8);
  }

  const bitLength = ascii.length * 8;
  words[words.length] = (bitLength / maxWord) | 0;
  words[words.length] = bitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    const workingHash = hash.slice(0, 8);

    for (let i = 0; i < 64; i += 1) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = workingHash[0];
      const e = workingHash[4];
      const temp1 =
        workingHash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & workingHash[5]) ^ (~e & workingHash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & workingHash[1]) ^ (a & workingHash[2]) ^ (workingHash[1] & workingHash[2]));

      workingHash.unshift((temp1 + temp2) | 0);
      workingHash[4] = (workingHash[4] + temp1) | 0;
      workingHash.pop();
    }

    for (let i = 0; i < 8; i += 1) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  let result = "";
  for (let i = 0; i < 8; i += 1) {
    for (let j = 3; j + 1; j -= 1) {
      const byte = (hash[i] >> (j * 8)) & 255;
      result += (byte < 16 ? "0" : "") + byte.toString(16);
    }
  }
  return result;
}

function rightRotate(value, amount) {
  return (value >>> amount) | (value << (32 - amount));
}

function isFinderCell(index) {
  const row = Math.floor(index / 17);
  const col = index % 17;
  const inTopLeft = row < 5 && col < 5;
  const inTopRight = row < 5 && col > 11;
  const inBottomLeft = row > 11 && col < 5;
  const border = row === 0 || row === 4 || col === 0 || col === 4 || col === 12 || col === 16;
  const center = row >= 2 && row <= 3 && (col === 2 || col === 3 || col === 14 || col === 15);
  return (inTopLeft || inTopRight || inBottomLeft) && (border || center);
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      chain: state.chain,
      batches: state.batches,
      selectedBatchId: state.selectedBatchId
    })
  );
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn("Cannot load local state", error);
    return null;
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.setTimeout(() => elements.toast.classList.remove("show"), 2600);
}
