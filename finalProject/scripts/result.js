import { calculateOffGridSpecs, saveLastCalculation } from './solar-utils.js';

const submittedEl = document.querySelector('#submitted-params');
const specsEl = document.querySelector('#calculated-specs');
const params = new URLSearchParams(window.location.search);

const setupName = (params.get('setupName') || '').trim();
const dailyWh = Number(params.get('dailyWh'));
const systemVoltage = Number(params.get('systemVoltage'));
const peakSun = Number(params.get('peakSun'));
const autonomyDays = Number(params.get('autonomyDays'));

if (submittedEl && specsEl) {
  if (setupName && dailyWh > 0 && systemVoltage > 0 && peakSun > 0 && autonomyDays > 0) {
    const result = {
      setupName,
      ...calculateOffGridSpecs({ dailyWh, systemVoltage, peakSun, autonomyDays })
    };
    saveLastCalculation(result);

    submittedEl.innerHTML = `
      <dt>Setup Name</dt><dd>${result.setupName}</dd>
      <dt>Daily Load</dt><dd>${result.dailyWh} Wh/day</dd>
      <dt>System Voltage</dt><dd>${result.systemVoltage}V DC</dd>
      <dt>Peak Sun Hours</dt><dd>${result.peakSun} hrs/day</dd>
      <dt>Autonomy Days</dt><dd>${result.autonomyDays} day(s)</dd>
    `;

    specsEl.innerHTML = `
      <dt>Battery Bank Capacity</dt><dd>${result.batteryWh} Wh (${result.batteryAh} Ah @ ${result.systemVoltage}V)</dd>
      <dt>Recommended Solar Array</dt><dd>${result.recommendedSolarWatts} W minimum</dd>
      <dt>Estimated MPPT Charge Current</dt><dd>${result.chargeAmps} A</dd>
    `;
  } else {
    submittedEl.innerHTML = '<dt>Status</dt><dd>No valid form parameters received. Please submit the calculator form.</dd>';
  }
}