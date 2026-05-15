const TANKS_KEY = 'faniya_tanks';
const OPS_KEY = 'faniya_operations';

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ─── Tanks ───────────────────────────────────────────────────
export function getTanks() {
  try {
    return JSON.parse(localStorage.getItem(TANKS_KEY)) || [];
  } catch { return []; }
}

export function saveTank(tank) {
  const tanks = getTanks();
  if (tank.id) {
    const idx = tanks.findIndex(t => t.id === tank.id);
    if (idx >= 0) tanks[idx] = tank;
    else tanks.push(tank);
  } else {
    tank.id = genId();
    tank.createdAt = new Date().toISOString();
    tanks.push(tank);
  }
  localStorage.setItem(TANKS_KEY, JSON.stringify(tanks));
  return tank;
}

export function deleteTank(id) {
  const tanks = getTanks().filter(t => t.id !== id);
  localStorage.setItem(TANKS_KEY, JSON.stringify(tanks));
  // Remove operations for this tank
  const ops = getOperations().filter(o => o.tankId !== id && o.fromTankId !== id && o.toTankId !== id);
  localStorage.setItem(OPS_KEY, JSON.stringify(ops));
}

export function getTankById(id) {
  return getTanks().find(t => t.id === id);
}

// ─── Operations ──────────────────────────────────────────────
export function getOperations(tankId = null) {
  try {
    const all = JSON.parse(localStorage.getItem(OPS_KEY)) || [];
    if (!tankId) return all;
    return all.filter(o => o.tankId === tankId || o.fromTankId === tankId || o.toTankId === tankId);
  } catch { return []; }
}

export function addOperation(op) {
  const ops = getOperations();
  op.id = genId();
  op.timestamp = new Date().toISOString();
  ops.unshift(op); // newest first
  localStorage.setItem(OPS_KEY, JSON.stringify(ops));
  return op;
}

export function deleteOperation(id) {
  const ops = getOperations().filter(o => o.id !== id);
  localStorage.setItem(OPS_KEY, JSON.stringify(ops));
}

export function clearAllData() {
  localStorage.removeItem(TANKS_KEY);
  localStorage.removeItem(OPS_KEY);
}
