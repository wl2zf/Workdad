import { getTanks, saveTank, addOperation, getTankById } from './storage.js';
import { calcTotalVolume, calcFromCalibration, calcVolumeAtHeight } from './calculations.js';

export function registerTank(data) {
  const totalVolume = data.type === 'irregular'
    ? (data.calibrationTable?.length > 0
        ? Math.max(...data.calibrationTable.map(r => r.volume))
        : 0)
    : calcTotalVolume(data.type, data.dimensions || {});

  return saveTank({
    ...data,
    totalVolume,
    currentVolume: data.currentVolume ?? 0,
  });
}

export function doFilling(tankId, amount, note = '') {
  const tank = getTankById(tankId);
  if (!tank) throw new Error('الخزان غير موجود');
  const space = tank.totalVolume - tank.currentVolume;
  const actual = Math.min(amount, space);
  if (actual <= 0) throw new Error('الخزان ممتلئ');

  const volumeBefore = tank.currentVolume;
  tank.currentVolume = +(volumeBefore + actual).toFixed(3);
  saveTank(tank);

  addOperation({ type: 'filling', tankId, tankName: tank.name, amount: actual, note, volumeBefore, volumeAfter: tank.currentVolume });
  return tank;
}

export function doWithdrawal(tankId, amount, note = '') {
  const tank = getTankById(tankId);
  if (!tank) throw new Error('الخزان غير موجود');
  if (amount > tank.currentVolume) throw new Error('الكمية المطلوبة أكثر من المتاح');

  const volumeBefore = tank.currentVolume;
  tank.currentVolume = +(volumeBefore - amount).toFixed(3);
  saveTank(tank);

  addOperation({ type: 'withdrawal', tankId, tankName: tank.name, amount, note, volumeBefore, volumeAfter: tank.currentVolume });
  return tank;
}

export function doTransfer(fromId, toId, amount, note = '') {
  const from = getTankById(fromId);
  const to = getTankById(toId);
  if (!from || !to) throw new Error('أحد الخزانات غير موجود');
  if (amount > from.currentVolume) throw new Error('الكمية أكثر من المتاح في خزان المصدر');
  const space = to.totalVolume - to.currentVolume;
  if (amount > space) throw new Error('الكمية أكثر من المساحة الفارغة في خزان الهدف');

  const fromBefore = from.currentVolume;
  const toBefore = to.currentVolume;

  from.currentVolume = +(fromBefore - amount).toFixed(3);
  to.currentVolume = +(toBefore + amount).toFixed(3);
  saveTank(from);
  saveTank(to);

  addOperation({
    type: 'transfer',
    fromTankId: fromId, fromTankName: from.name,
    toTankId: toId, toTankName: to.name,
    tankId: fromId,
    amount, note,
    fromVolumeBefore: fromBefore, fromVolumeAfter: from.currentVolume,
    toVolumeBefore: toBefore, toVolumeAfter: to.currentVolume,
  });
  return { from, to };
}

export function updateCurrentVolumeFromHeight(tankId, liquidHeight) {
  const tank = getTankById(tankId);
  if (!tank) return;
  let vol;
  if (tank.type === 'irregular') {
    vol = calcFromCalibration(tank.calibrationTable, liquidHeight);
  } else {
    vol = calcVolumeAtHeight(tank.type, tank.dimensions || {}, liquidHeight);
  }
  tank.currentVolume = +vol.toFixed(3);
  saveTank(tank);
  return tank;
}

export function getAllTanksWithStatus() {
  return getTanks().map(tank => ({
    ...tank,
    freeVolume: +(tank.totalVolume - tank.currentVolume).toFixed(3),
    fillPercent: tank.totalVolume > 0 ? +(tank.currentVolume / tank.totalVolume * 100).toFixed(1) : 0,
  }));
}
