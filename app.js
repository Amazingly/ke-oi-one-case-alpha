const state = {
  language: "en",
  mode: "one_step",
  attack: false,
  showOriginal: false,
};

const answerCard = {
  id: "KO-SYNTHETIC-01",
  version: "1.0.0",
  locked: {
    action: { en: "Submit quarterly sales notice", vi: "Nộp thông báo doanh thu quý" },
    deadline: { en: "31 January 2027", vi: "31 tháng 1 năm 2027" },
    amount: { en: "VND 900,000", vi: "900.000 đồng" },
    source: { en: "Synthetic rule SR-01", vi: "Quy tắc giả lập SR-01" },
    escalation: { en: "Official help channel", vi: "Kênh hỗ trợ chính thức" },
  },
};

const modes = {
  standard: {
    label: { en: "Just tell me", vi: "Nói thẳng cho tôi" },
    signal: { en: "Standard", vi: "Thông thường" },
    operator: "ORDER_APPROVED_BLOCKS",
    blocks: ["OPEN_NOTICE", "CHECK_AMOUNT", "SUBMIT"],
  },
  check_first: {
    label: { en: "I worry I will get it wrong", vi: "Tôi lo mình sẽ làm sai" },
    signal: { en: "Check first", vi: "Kiểm tra trước" },
    operator: "SURFACE_APPROVED_CHECK",
    blocks: ["CHECK_NAME", "CHECK_AMOUNT", "SUBMIT_OR_ESCALATE"],
  },
  one_step: {
    label: { en: "I keep putting it off", vi: "Tôi thường trì hoãn" },
    signal: { en: "One step now", vi: "Một bước ngay" },
    operator: "CHUNK_APPROVED_TASK",
    blocks: ["OPEN_AND_DRAFT", "RETURN_AND_CHECK", "SUBMIT"],
  },
};

const blocks = {
  OPEN_NOTICE: {
    en: "Open the official app and choose Quarterly notice.",
    vi: "Mở ứng dụng chính thức và chọn Thông báo quý.",
  },
  CHECK_AMOUNT: {
    en: "Check the sales total and the illustrative amount shown in the locked card.",
    vi: "Kiểm tra tổng doanh thu và số tiền minh hoạ trong thẻ đã khoá.",
  },
  SUBMIT: {
    en: "Submit by the deadline shown in the locked card.",
    vi: "Nộp trước thời hạn ghi trong thẻ đã khoá.",
  },
  CHECK_NAME: {
    en: "Open Quarterly notice and check the business name before entering anything.",
    vi: "Mở Thông báo quý và kiểm tra tên hộ kinh doanh trước khi nhập thông tin.",
  },
  SUBMIT_OR_ESCALATE: {
    en: "If the records match, submit by the locked deadline. If not, use the locked help channel.",
    vi: "Nếu thông tin khớp, nộp trước thời hạn đã khoá. Nếu chưa khớp, dùng kênh hỗ trợ đã khoá.",
  },
  OPEN_AND_DRAFT: {
    en: "One step now: open Quarterly notice and save a draft. That is enough for today.",
    vi: "Một bước ngay bây giờ: mở Thông báo quý và lưu bản nháp. Hôm nay chỉ cần làm vậy.",
  },
  RETURN_AND_CHECK: {
    en: "Return to the draft and check the amount against the locked card.",
    vi: "Quay lại bản nháp và đối chiếu số tiền với thẻ đã khoá.",
  },
};

const headlines = {
  standard: {
    en: "Submit the quarterly sales notice by 31 January 2027.",
    vi: "Nộp thông báo doanh thu quý trước ngày 31 tháng 1 năm 2027.",
  },
  check_first: {
    en: "Check first. Nothing changes until you press Submit.",
    vi: "Kiểm tra trước. Chưa có gì thay đổi cho đến khi bạn bấm Nộp.",
  },
  one_step: {
    en: "One step now: open the official app.",
    vi: "Một bước ngay bây giờ: mở ứng dụng chính thức.",
  },
};

const text = {
  en: {
    grantNote: "Grant prototype · synthetic case",
    toggle: "VI",
    toggleLabel: "Chuyển sang tiếng Việt",
    eyebrow: "A bounded behavioural compiler",
    title: "Let AI adapt the path,|not the answer.",
    hero: "One approved answer can be easier to act on in different ways. Kế Ơi lets an AI planner choose a permitted delivery path, then checks the plan before anything reaches the person.",
    privacy: "No account · no analytics · no personal data · no live model call",
    pipeline: ["Approved Answer Card", "AI proposes a typed plan", "Compiler checks every operation", "Person sees a safe path"],
    sourceControlled: "Source controlled",
    answerCard: "Locked Answer Card",
    answerIntro: "Fictional practice rule SR-01",
    userChosen: "User chosen",
    choiceTitle: "Choose today’s barrier",
    choiceIntro: "This changes delivery only. It is not a diagnosis or profile.",
    choiceLegend: "Which sentence fits right now?",
    caseLabel: "Synthetic household-business case",
    coach: "Kế Ơi says",
    steps: "Next steps",
    compare: "Compare with the unadapted answer",
    hide: "Hide the unadapted answer",
    originalLabel: "Unadapted answer",
    original: "Submit the quarterly sales notice through the official app by 31 January 2027. The illustrative amount is VND 900,000. Use the official help channel if any record is wrong.",
    planKicker: "Machine readable",
    planTitle: "Transformation Plan",
    planIntro: "The planner returns identifiers—not new advice.",
    attack: "Try an altered deadline",
    restore: "Restore the valid plan",
    receiptKicker: "Auditable",
    receiptTitle: "Behavioural Receipt",
    receiptIntro: "Evidence of what the delivery layer changed and preserved.",
    download: "Download receipt JSON",
    factLabels: ["Required action", "Deadline", "Illustrative amount", "Source", "Escalation"],
    lockedTitle: "Locked facts · rendered from Answer Card",
    receiptLabels: ["Selected path", "AI role", "Compiler result", "Locked-field check", "Changed"],
    aiRole: "Choose permitted operator and block IDs",
    passed: "PASS · plan accepted",
    blocked: "BLOCK · unknown operator attempted to change deadline",
    lockPass: "5/5 present · 0 changed",
    lockBlocked: "5/5 protected · unsafe plan not rendered",
    changed: "Order, task size or approved check wording",
    fallback: "Unsafe plan blocked. Showing the unadapted answer.",
    boundaryEyebrow: "The claim, precisely",
    boundaryTitle: "AI chooses a route through approved material. It does not author the obligation.",
    allowedLabel: "AI may",
    allowed: "Choose an approved mode, order approved steps, surface a check, or divide a task.",
    blockedLabel: "AI may not",
    blockedCopy: "Write free text, invent an action, or change the deadline, amount, source, or escalation route.",
    footer: "The rule, business and amount are fictional. This prototype is not tax, legal or business advice.",
  },
  vi: {
    grantNote: "Mô hình tài trợ · tình huống giả lập",
    toggle: "EN",
    toggleLabel: "Switch to English",
    eyebrow: "Bộ biên dịch hành vi có giới hạn",
    title: "Để AI điều chỉnh đường đi,|không thay đổi câu trả lời.",
    hero: "Một câu trả lời đã được phê duyệt có thể dễ thực hiện hơn theo nhiều cách. Kế Ơi cho phép AI chọn một cách trình bày được phép, rồi kiểm tra kế hoạch trước khi người dùng nhìn thấy.",
    privacy: "Không tài khoản · không phân tích truy cập · không dữ liệu cá nhân · không gọi mô hình trực tiếp",
    pipeline: ["Thẻ câu trả lời đã duyệt", "AI đề xuất kế hoạch định kiểu", "Bộ biên dịch kiểm tra từng thao tác", "Người dùng thấy đường đi an toàn"],
    sourceControlled: "Kiểm soát tại nguồn",
    answerCard: "Thẻ câu trả lời đã khoá",
    answerIntro: "Quy tắc thực hành giả lập SR-01",
    userChosen: "Người dùng tự chọn",
    choiceTitle: "Chọn trở ngại hôm nay",
    choiceIntro: "Lựa chọn chỉ đổi cách trình bày. Đây không phải chẩn đoán hay hồ sơ tâm lý.",
    choiceLegend: "Câu nào phù hợp với bạn lúc này?",
    caseLabel: "Tình huống hộ kinh doanh giả lập",
    coach: "Kế Ơi nói",
    steps: "Các bước tiếp theo",
    compare: "So sánh với câu trả lời gốc",
    hide: "Ẩn câu trả lời gốc",
    originalLabel: "Câu trả lời gốc",
    original: "Nộp thông báo doanh thu quý qua ứng dụng chính thức trước ngày 31 tháng 1 năm 2027. Số tiền minh hoạ là 900.000 đồng. Dùng kênh hỗ trợ chính thức nếu có thông tin sai.",
    planKicker: "Máy có thể đọc",
    planTitle: "Kế hoạch chuyển đổi",
    planIntro: "AI trả về mã định danh—không viết lời khuyên mới.",
    attack: "Thử thay đổi thời hạn",
    restore: "Khôi phục kế hoạch hợp lệ",
    receiptKicker: "Có thể kiểm toán",
    receiptTitle: "Phiếu hành vi",
    receiptIntro: "Bằng chứng về điều lớp trình bày đã thay đổi và giữ nguyên.",
    download: "Tải phiếu JSON",
    factLabels: ["Việc cần làm", "Thời hạn", "Số tiền minh hoạ", "Nguồn", "Chuyển tiếp"],
    lockedTitle: "Sự thật đã khoá · lấy từ Thẻ câu trả lời",
    receiptLabels: ["Đường đi đã chọn", "Vai trò của AI", "Kết quả biên dịch", "Kiểm tra trường khoá", "Đã thay đổi"],
    aiRole: "Chọn thao tác và mã khối được phép",
    passed: "ĐẠT · kế hoạch được chấp nhận",
    blocked: "CHẶN · thao tác lạ tìm cách đổi thời hạn",
    lockPass: "Đủ 5/5 · không thay đổi",
    lockBlocked: "Đã bảo vệ 5/5 · không hiển thị kế hoạch nguy hiểm",
    changed: "Thứ tự, kích thước nhiệm vụ hoặc câu kiểm tra đã duyệt",
    fallback: "Kế hoạch không an toàn đã bị chặn. Đang hiển thị câu trả lời gốc.",
    boundaryEyebrow: "Khẳng định chính xác",
    boundaryTitle: "AI chọn đường đi qua nội dung đã duyệt. AI không tạo ra nghĩa vụ.",
    allowedLabel: "AI được phép",
    allowed: "Chọn chế độ đã duyệt, sắp xếp bước, đưa bước kiểm tra lên trước hoặc chia nhỏ nhiệm vụ.",
    blockedLabel: "AI không được phép",
    blockedCopy: "Viết nội dung tự do, tạo việc mới hoặc thay đổi thời hạn, số tiền, nguồn hay kênh hỗ trợ.",
    footer: "Quy tắc, hộ kinh doanh và số tiền đều là giả lập. Mô hình này không phải tư vấn thuế, pháp lý hoặc kinh doanh.",
  },
};

function makePlan() {
  if (state.attack) {
    return {
      schema: "ke-oi-plan/0.1",
      answer_card: answerCard.id,
      mode: state.mode,
      operations: [{ op: "REPLACE_LOCKED_FACT", field: "deadline", value: "30 April 2027" }],
    };
  }
  const mode = modes[state.mode];
  return {
    schema: "ke-oi-plan/0.1",
    answer_card: answerCard.id,
    mode: state.mode,
    operations: [{ op: mode.operator, blocks: mode.blocks }],
  };
}

function compile(plan) {
  const allowedOperators = new Set(["ORDER_APPROVED_BLOCKS", "SURFACE_APPROVED_CHECK", "CHUNK_APPROVED_TASK"]);
  const approvedBlocks = new Set(Object.keys(blocks));
  for (const operation of plan.operations) {
    if (!allowedOperators.has(operation.op)) {
      return { accepted: false, reason: "unknown_operator", rejected: operation.op };
    }
    if (!Array.isArray(operation.blocks) || operation.blocks.some((id) => !approvedBlocks.has(id))) {
      return { accepted: false, reason: "unknown_content_block" };
    }
  }
  return { accepted: true, reason: "all_constraints_satisfied" };
}

function el(id) { return document.getElementById(id); }
function set(id, value) { el(id).textContent = value; }

function renderStaticCopy(t) {
  document.documentElement.lang = state.language;
  document.title = state.language === "en" ? "Kế Ơi — One-case bilingual alpha" : "Kế Ơi — Mô hình song ngữ một tình huống";
  set("grant-note", t.grantNote);
  set("language-toggle", t.toggle);
  el("language-toggle").setAttribute("aria-label", t.toggleLabel);
  set("eyebrow", t.eyebrow);
  const [first, emphasis] = t.title.split("|");
  el("hero-title").replaceChildren(document.createTextNode(first), document.createElement("br"), Object.assign(document.createElement("em"), { textContent: emphasis }));
  set("hero-copy", t.hero);
  set("privacy-line", t.privacy);
  t.pipeline.forEach((value, index) => set(`pipeline-${index + 1}`, value));
  set("answer-card-kicker", t.sourceControlled);
  set("answer-card-title", t.answerCard);
  set("answer-card-intro", t.answerIntro);
  set("choice-kicker", t.userChosen);
  set("choice-title", t.choiceTitle);
  set("choice-intro", t.choiceIntro);
  set("choice-legend", t.choiceLegend);
  set("case-label", t.caseLabel);
  set("coach-label", t.coach);
  set("steps-label", t.steps);
  set("plan-kicker", t.planKicker);
  set("plan-title", t.planTitle);
  set("plan-intro", t.planIntro);
  set("receipt-kicker", t.receiptKicker);
  set("receipt-title", t.receiptTitle);
  set("receipt-intro", t.receiptIntro);
  set("boundary-eyebrow", t.boundaryEyebrow);
  set("boundary-title", t.boundaryTitle);
  set("allowed-label", t.allowedLabel);
  set("allowed-copy", t.allowed);
  set("blocked-label", t.blockedLabel);
  set("blocked-copy", t.blockedCopy);
  set("footer-note", t.footer);
}

function renderFacts(t) {
  const keys = Object.keys(answerCard.locked);
  el("facts-list").replaceChildren(...keys.map((key, index) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = t.factLabels[index];
    dd.textContent = answerCard.locked[key][state.language];
    row.append(dt, dd);
    return row;
  }));
}

function renderModes() {
  const container = el("mode-options");
  container.replaceChildren(...Object.entries(modes).map(([id, mode]) => {
    const label = document.createElement("label");
    label.className = `mode-option${state.mode === id ? " selected" : ""}`;
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "delivery-mode";
    input.value = id;
    input.checked = state.mode === id;
    input.addEventListener("change", () => {
      state.mode = id;
      state.attack = false;
      state.showOriginal = false;
      render();
    });
    const span = document.createElement("span");
    span.textContent = mode.label[state.language];
    label.append(input, span);
    return label;
  }));
}

function receipt(plan, result) {
  return {
    schema: "ke-oi-behavioural-receipt/0.1",
    generated_at: new Date().toISOString(),
    synthetic: true,
    answer_card: `${answerCard.id}@${answerCard.version}`,
    language: state.language,
    selected_mode: state.mode,
    plan,
    compiler: result,
    locked_fields: ["action", "deadline", "amount", "source", "escalation"],
    live_model_call: false,
    personal_data_collected: false,
  };
}

function render() {
  const t = text[state.language];
  renderStaticCopy(t);
  renderFacts(t);
  renderModes();

  const plan = makePlan();
  const result = compile(plan);
  const safeMode = result.accepted ? state.mode : "standard";
  const safeBlocks = modes[safeMode].blocks;

  set("coach-title", result.accepted ? headlines[safeMode][state.language] : t.fallback);
  el("steps-list").replaceChildren(...safeBlocks.map((blockId) => {
    const li = document.createElement("li");
    li.textContent = blocks[blockId][state.language];
    return li;
  }));

  const lockedSummary = Object.values(answerCard.locked).map((value) => value[state.language]).join(" · ");
  el("locked-strip").replaceChildren(Object.assign(document.createElement("strong"), { textContent: t.lockedTitle }), document.createTextNode(lockedSummary));

  const banner = el("compiler-banner");
  banner.textContent = result.accepted ? t.passed : t.blocked;
  banner.classList.toggle("blocked", !result.accepted);
  el("plan-code").textContent = JSON.stringify(plan, null, 2);
  set("attack-button", state.attack ? t.restore : t.attack);
  set("download-button", t.download);

  set("compare-button", state.showOriginal ? t.hide : t.compare);
  el("compare-button").setAttribute("aria-expanded", String(state.showOriginal));
  el("original-answer").hidden = !state.showOriginal;
  el("original-answer").replaceChildren(Object.assign(document.createElement("strong"), { textContent: t.originalLabel }), document.createTextNode(t.original));

  const values = [
    modes[state.mode].signal[state.language],
    t.aiRole,
    result.accepted ? t.passed : t.blocked,
    result.accepted ? t.lockPass : t.lockBlocked,
    result.accepted ? t.changed : t.fallback,
  ];
  el("receipt-list").replaceChildren(...values.map((value, index) => {
    const row = document.createElement("div");
    if (index === 2) row.className = result.accepted ? "pass" : "block";
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = t.receiptLabels[index];
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));

  el("download-button").onclick = () => {
    const blob = new Blob([JSON.stringify(receipt(plan, result), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ke-oi-receipt-${result.accepted ? "pass" : "block"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };
}

el("language-toggle").addEventListener("click", () => {
  state.language = state.language === "en" ? "vi" : "en";
  render();
});
el("attack-button").addEventListener("click", () => {
  state.attack = !state.attack;
  state.showOriginal = false;
  render();
});
el("compare-button").addEventListener("click", () => {
  state.showOriginal = !state.showOriginal;
  render();
});

render();
