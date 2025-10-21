(function(){
  'use strict';

  const fmtINR = (n) => {
    if (!isFinite(n)) return '—';
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);
  };
  const fmtPct = (n) => isFinite(n) ? `${n.toFixed(2)}%` : '—';

  const el = (id) => document.getElementById(id);

  const inputs = {
    numVehicles: el('numVehicles'),
    assetPrice: el('assetPrice'),
    gstPercent: el('gstPercent'),
    tcsPercent: el('tcsPercent'),
    downPaymentType: el('downPaymentType'),
    downPaymentValue: el('downPaymentValue'),
    amcFunding: el('amcFunding'),
    cgtmse: el('cgtmse'),
    requiredValue: el('requiredValue'),
    ltvThreshold: el('ltvThreshold'),
  };

  const out = {
    bPer: el('bPer'), bTotal: el('bTotal'),
    gstAmountPer: el('gstAmountPer'), gstAmountTotal: el('gstAmountTotal'),
    tcsAmountPer: el('tcsAmountPer'), tcsAmountTotal: el('tcsAmountTotal'),
    downPaymentAmountPer: el('downPaymentAmountPer'), downPaymentAmountTotal: el('downPaymentAmountTotal'),
    dmxPer: el('dmxPer'), dmxTotal: el('dmxTotal'),
    dPer: el('dPer'), dTotal: el('dTotal'),
    ltvActual: el('ltvActual'), grade: el('grade'),
    warning: el('warning'),
    exampleText: el('exampleText'),
  };

  function readFloat(input){
    const v = parseFloat(String(input.value).replace(/,/g,''));
    return Number.isFinite(v) ? v : 0;
  }

  function calc(){
    const numVehicles = Math.max(1, Math.floor(readFloat(inputs.numVehicles)) || 1);
    inputs.numVehicles.value = String(numVehicles);

    const assetPrice = readFloat(inputs.assetPrice); // per vehicle
    const gstPercent = readFloat(inputs.gstPercent); // percent
    const tcsPercent = readFloat(inputs.tcsPercent); // percent

    const gstAmtPer = assetPrice * (gstPercent/100);
    const tcsAmtPer = assetPrice * (tcsPercent/100);

    // B: Base for LTV (DAN) per vehicle: Asset + GST + TCS
    const bPer = assetPrice + gstAmtPer + tcsAmtPer;
    const bTotal = bPer * numVehicles;

    // Down payment per vehicle
    const dpType = inputs.downPaymentType.value;
    const dpVal = readFloat(inputs.downPaymentValue);
    const downPaymentPer = dpType === 'percent' ? (bPer * (dpVal/100)) : dpVal;

    const amcPer = readFloat(inputs.amcFunding);
    const cgtmsePer = readFloat(inputs.cgtmse);
    const d3Per = readFloat(inputs.requiredValue);

    // D: Funding required per vehicle (from sheet: D1 + D2 + D3 + B - C)
    const dPer = amcPer + cgtmsePer + d3Per + bPer - downPaymentPer;
    const dTotal = dPer * numVehicles;

    const ltvThresholdPct = readFloat(inputs.ltvThreshold);

    // DMx: Maximum funding ((%LTV Threshold)/100) * B
    const dmxPer = (ltvThresholdPct/100) * bPer;
    const dmxTotal = dmxPer * numVehicles;

    // E: LTV (Actual) = (D/B) * 100
    const ltvActual = bPer > 0 ? (dPer / bPer) * 100 : 0;

    // F: Provisional Credit Grading - simple illustrative rule
    // A: LTV <= 75, B: <= 85, C: <= 90, D: > 90
    let grade = '—';
    if (bPer > 0){
      if (ltvActual <= 75) grade = 'A';
      else if (ltvActual <= 85) grade = 'B';
      else if (ltvActual <= 90) grade = 'C';
      else grade = 'D';
    }

    // Warning if requested funding exceeds DMx
    const over = dPer - dmxPer;
    if (over > 1e-6){
      out.warning.hidden = false;
      out.warning.textContent = `Requested funding per vehicle exceeds maximum by ${fmtINR(over)}. Consider more down payment or lower add-ons.`;
    } else {
      out.warning.hidden = true;
      out.warning.textContent = '';
    }

    // Outputs
    out.bPer.textContent = fmtINR(bPer);
    out.bTotal.textContent = fmtINR(bTotal);

    out.gstAmountPer.textContent = fmtINR(gstAmtPer);
    out.gstAmountTotal.textContent = fmtINR(gstAmtPer * numVehicles);

    out.tcsAmountPer.textContent = fmtINR(tcsAmtPer);
    out.tcsAmountTotal.textContent = fmtINR(tcsAmtPer * numVehicles);

    out.downPaymentAmountPer.textContent = fmtINR(downPaymentPer);
    out.downPaymentAmountTotal.textContent = fmtINR(downPaymentPer * numVehicles);

    out.dmxPer.textContent = fmtINR(dmxPer);
    out.dmxTotal.textContent = fmtINR(dmxTotal);

    out.dPer.textContent = fmtINR(dPer);
    out.dTotal.textContent = fmtINR(dTotal);

    out.ltvActual.textContent = fmtPct(ltvActual);
    out.grade.textContent = grade;

    // Example text
    const example = [
      `Inputs (per vehicle):`,
      `  Asset price = ${fmtINR(assetPrice)}`,
      `  GST% = ${gstPercent}%, TCS% = ${tcsPercent}%`,
      `  B = Asset + GST + TCS = ${fmtINR(assetPrice)} + ${fmtINR(gstAmtPer)} + ${fmtINR(tcsAmtPer)} = ${fmtINR(bPer)}`,
      `  Down payment = ${dpType==='percent'?`${dpVal}% of B`:`Amount`} = ${fmtINR(downPaymentPer)}`,
      `  D1 (AMC) = ${fmtINR(amcPer)}, D2 (CGTMSE) = ${fmtINR(cgtmsePer)}, D3 (Required) = ${fmtINR(d3Per)}`,
      `Calculations:`,
      `  D (Funding required) = D1 + D2 + D3 + B - Down = ${fmtINR(dPer)}`,
      `  DMx (Max funding) = (LTV Threshold/100) * B = (${ltvThresholdPct}% of B) = ${fmtINR(dmxPer)}`,
      `  LTV (Actual) = (D/B)*100 = ${fmtPct(ltvActual)}`,
      `Scaling by number of vehicles (${numVehicles}):`,
      `  B total = ${fmtINR(bTotal)}`,
      `  D total = ${fmtINR(dTotal)}`,
      `  DMx total = ${fmtINR(dmxTotal)}`,
    ].join('\n');
    out.exampleText.textContent = example;
  }

  function loadExample(){
    inputs.numVehicles.value = '2';
    inputs.assetPrice.value = '2000000';
    inputs.gstPercent.value = '28';
    inputs.tcsPercent.value = '1';
    inputs.downPaymentType.value = 'percent';
    inputs.downPaymentValue.value = '5';
    inputs.amcFunding.value = '25000';
    inputs.cgtmse.value = '10000';
    inputs.requiredValue.value = '0';
    inputs.ltvThreshold.value = '85';
    calc();
  }

  function reset(){
    Object.assign(inputs, inputs); // no-op to satisfy lints
    for (const i of Object.values(inputs)){
      if (i.tagName === 'INPUT') i.value = '';
    }
    inputs.numVehicles.value = '1';
    inputs.gstPercent.value = '28';
    inputs.tcsPercent.value = '1';
    inputs.downPaymentType.value = 'percent';
    inputs.downPaymentValue.value = '10';
    inputs.ltvThreshold.value = '85';
    inputs.amcFunding.value = '0';
    inputs.cgtmse.value = '0';
    inputs.requiredValue.value = '0';
    calc();
  }

  // Wire events
  for (const i of Object.values(inputs)){
    i.addEventListener('input', calc);
    i.addEventListener('change', calc);
  }
  document.getElementById('useExample').addEventListener('click', loadExample);
  document.getElementById('resetAll').addEventListener('click', reset);

  // Initial run
  calc();
})();
