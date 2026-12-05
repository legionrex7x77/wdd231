export function calculateOffGridSpecs({ dailyWh, systemVoltage, peakSun, autonomyDays }) {
  const batteryWh = Math.round((dailyWh * autonomyDays) / 0.8);
  const batteryAh = Math.round(batteryWh / systemVoltage);
  const recommendedSolarWatts = Math.round(dailyWh / (peakSun * 0.78));
  const chargeAmps = Math.round(recommendedSolarWatts / systemVoltage);

  return {
    dailyWh,
    systemVoltage,
    peakSun,
    autonomyDays,
    batteryWh,
    batteryAh,
    recommendedSolarWatts,
    chargeAmps
  };
}

export function saveLastCalculation(data) {
  localStorage.setItem('chalcoSolarLastCalc', JSON.stringify(data));
}

export function loadLastCalculation() {
  const raw = localStorage.getItem('chalcoSolarLastCalc');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}