import { loadLastCalculation } from './solar-utils.js';

const previewEl = document.querySelector('#saved-calc-preview');
const previous = loadLastCalculation();

if (previous) {
  const setupInput = document.querySelector('#setup-name');
  const whInput = document.querySelector('#daily-wh');
  const voltSelect = document.querySelector('#system-voltage');
  const sunInput = document.querySelector('#peak-sun');
  const autoInput = document.querySelector('#autonomy-days');

  if (setupInput && previous.setupName) setupInput.value = previous.setupName;
  if (whInput) whInput.value = previous.dailyWh;
  if (voltSelect) voltSelect.value = String(previous.systemVoltage);
  if (sunInput) sunInput.value = previous.peakSun;
  if (autoInput) autoInput.value = previous.autonomyDays;

  if (previewEl) {
    previewEl.textContent = `Loaded saved setup "${previous.setupName || 'Custom'}": ${previous.dailyWh} Wh/day → ${previous.batteryAh} Ah @ ${previous.systemVoltage}V & ${previous.recommendedSolarWatts}W solar.`;
  }
}