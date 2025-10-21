/* Volvo Vehicle Finance Calculator - Interactive */
(function () {
  const els = {
    vehicleCount: document.getElementById('vehicleCount'),
    assetPrice: document.getElementById('assetPrice'),
    gstPercent: document.getElementById('gstPercent'),
    tcsPercent: document.getElementById('tcsPercent'),
    ltvBaseRadios: Array.from(document.querySelectorAll('input[name="ltvBase"]')),
    customBaseWrap: document.getElementById('customBaseWrap'),
    customBase: document.getElementById('customBase'),
    downPaymentPercent: document.getElementById('downPaymentPercent'),
    d1: document.getElementById('d1'),
    d2: document.getElementById('d2'),
    ltvThreshold: document.getElementById('ltvThreshold'),

    prefillBtn: document.getElementById('prefillBtn'),
    resetBtn: document.getElementById('resetBtn'),

    // outputs
    invoicePerVehicle: document.getElementById('invoicePerVehicle'),
    invoiceTotal: document.getElementById('invoiceTotal'),
    downPaymentAmt: document.getElementById('downPaymentAmt'),
    bTotal: document.getElementById('bTotal'),
    dMax: document.getElementById('dMax'),
    loanRequirement: document.getElementById('loanRequirement'),
    d3BankFunding: document.getElementById('d3BankFunding'),
    dTotalFunding: document.getElementById('dTotalFunding'),
    ltvActual: document.getElementById('ltvActual'),
    creditGrade: document.getElementById('creditGrade'),

    // breakdown
    pvAsset: document.getElementById('pvAsset'),
    pvGst: document.getElementById('pvGst'),
    pvTcs: document.getElementById('pvTcs'),
    pvInvoice: document.getElementById('pvInvoice'),
    pvD12: document.getElementById('pvD12'),
    pvD3: document.getElementById('pvD3'),
    totVehicles: document.getElementById('totVehicles'),
    totGst: document.getElementById('totGst'),
    totTcs: document.getElementById('totTcs'),
    marginShortfall: document.getElementById('marginShortfall'),
    headroom: document.getElementById('headroom'),
  };

  function parseNum(el) {
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : 0;
  }
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }
  function cur(n) {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);
  }
  function pct(n) {
    return `${n.toFixed(2)}%`;
  }

  function getLtvBasePerVehicle(state) {
    const mode = state.ltvBase;
    if (mode === 'asset') return state.assetPrice;
    if (mode === 'invoice') return state.invoicePerVehicle;
    return state.customBasePerVehicle;
  }

  function compute() {
    const state = {
      vehicleCount: Math.max(1, Math.round(parseNum(els.vehicleCount))),
      assetPrice: Math.max(0, parseNum(els.assetPrice)),
      gstPercent: Math.max(0, parseNum(els.gstPercent)),
      tcsPercent: Math.max(0, parseNum(els.tcsPercent)),
      ltvBase: els.ltvBaseRadios.find(r => r.checked)?.value || 'asset',
      customBasePerVehicle: Math.max(0, parseNum(els.customBase)),
      downPaymentPercent: clamp(parseNum(els.downPaymentPercent), 0, 100),
      d1PerVehicle: Math.max(0, parseNum(els.d1)),
      d2PerVehicle: Math.max(0, parseNum(els.d2)),
      ltvThreshold: clamp(parseNum(els.ltvThreshold), 0, 100),
    };

    // Taxes per vehicle
    const gstAmtPerVehicle = state.assetPrice * (state.gstPercent / 100);
    const tcsAmtPerVehicle = state.assetPrice * (state.tcsPercent / 100);
    const invoicePerVehicle = state.assetPrice + gstAmtPerVehicle + tcsAmtPerVehicle;

    // Base for LTV
    state.invoicePerVehicle = invoicePerVehicle; // assign for base calc
    const bPerVehicle = getLtvBasePerVehicle(state);
    const bTotal = bPerVehicle * state.vehicleCount;

    // Down payment
    const invoiceTotal = invoicePerVehicle * state.vehicleCount;
    const dpTotal = invoiceTotal * (state.downPaymentPercent / 100);

    // Contributions per vehicle
    const d1Total = state.d1PerVehicle * state.vehicleCount;
    const d2Total = state.d2PerVehicle * state.vehicleCount;

    // Net requirement prior to LTV cap
    const loanRequirement = Math.max(0, invoiceTotal - dpTotal - d1Total - d2Total);

    // DMx
    const dMax = (state.ltvThreshold / 100) * bTotal;

    // Actual bank funding is the lesser of requirement and the cap
    const d3Bank = Math.min(loanRequirement, dMax);

    // Total funding D
    const dTotal = d1Total + d2Total + d3Bank;

    // LTV actual
    const ltvActual = bTotal > 0 ? (dTotal / bTotal) * 100 : 0;

    // Grade
    let grade = 'A';
    if (ltvActual > state.ltvThreshold + 10) grade = 'D';
    else if (ltvActual > state.ltvThreshold + 5) grade = 'C';
    else if (ltvActual > state.ltvThreshold) grade = 'B';

    // Shortfall / headroom
    const shortfall = Math.max(0, loanRequirement - dMax);
    const headroom = Math.max(0, dMax - loanRequirement);

    // Render
    els.invoicePerVehicle.textContent = cur(invoicePerVehicle);
    els.invoiceTotal.textContent = cur(invoiceTotal);
    els.downPaymentAmt.textContent = cur(dpTotal);
    els.bTotal.textContent = cur(bTotal);
    els.dMax.textContent = cur(dMax);
    els.loanRequirement.textContent = cur(loanRequirement);
    els.d3BankFunding.textContent = cur(d3Bank);
    els.dTotalFunding.textContent = cur(dTotal);
    els.ltvActual.textContent = `${pct(ltvActual)} (thr ${pct(state.ltvThreshold)})`;
    els.creditGrade.textContent = grade;
    els.creditGrade.style.background = grade === 'A' ? 'rgba(34,197,94,0.15)' : grade === 'B' ? 'rgba(245,158,11,0.15)' : grade === 'C' ? 'rgba(249,115,22,0.15)' : 'rgba(239,68,68,0.15)';

    // Breakdown
    els.pvAsset.textContent = cur(state.assetPrice);
    els.pvGst.textContent = `${pct(state.gstPercent)} / ${cur(gstAmtPerVehicle)}`;
    els.pvTcs.textContent = `${pct(state.tcsPercent)} / ${cur(tcsAmtPerVehicle)}`;
    els.pvInvoice.textContent = cur(invoicePerVehicle);
    els.pvD12.textContent = `${cur(state.d1PerVehicle)} + ${cur(state.d2PerVehicle)} = ${cur(state.d1PerVehicle + state.d2PerVehicle)}`;
    els.pvD3.textContent = cur(d3Bank / state.vehicleCount);

    els.totVehicles.textContent = state.vehicleCount.toString();
    els.totGst.textContent = cur(gstAmtPerVehicle * state.vehicleCount);
    els.totTcs.textContent = cur(tcsAmtPerVehicle * state.vehicleCount);
    els.marginShortfall.textContent = shortfall > 0 ? `${cur(shortfall)} additional DP needed` : 'None';
    els.headroom.textContent = headroom > 0 ? `${cur(headroom)} available under DMx` : 'None';
  }

  function syncCustomBaseVisibility() {
    const selected = els.ltvBaseRadios.find(r => r.checked)?.value;
    els.customBaseWrap.hidden = selected !== 'custom';
  }

  function onChange() {
    syncCustomBaseVisibility();
    compute();
  }

  // Prefill with a complete example
  function prefillExample() {
    els.vehicleCount.value = '1';
    els.assetPrice.value = '200';
    els.gstPercent.value = '18';
    els.tcsPercent.value = '1';
    els.ltvBaseRadios.find(r => r.value === 'asset').checked = true;
    els.customBase.value = '200';
    els.downPaymentPercent.value = '5';
    els.d1.value = '0';
    els.d2.value = '0';
    els.ltvThreshold.value = '85';
    onChange();
  }

  function resetAll() {
    document.querySelector('form')?.reset?.(); // no-op if not a form
    prefillExample();
  }

  // Wire events
  [
    els.vehicleCount,
    els.assetPrice,
    els.gstPercent,
    els.tcsPercent,
    els.customBase,
    els.downPaymentPercent,
    els.d1,
    els.d2,
    els.ltvThreshold,
  ].forEach((el) => el.addEventListener('input', onChange));
  els.ltvBaseRadios.forEach(r => r.addEventListener('change', onChange));

  els.prefillBtn.addEventListener('click', prefillExample);
  els.resetBtn.addEventListener('click', resetAll);

  // initial
  prefillExample();
})();
