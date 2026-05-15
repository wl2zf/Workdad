// All volumes in LITERS, dimensions in CM

export const TANK_TYPES = {
  VERTICAL_CYLINDER: 'vertical_cylinder',
  HORIZONTAL_CYLINDER: 'horizontal_cylinder',
  SQUARE: 'square',
  RECTANGULAR: 'rectangular',
  IRREGULAR: 'irregular',
};

export const TANK_TYPE_LABELS = {
  vertical_cylinder: 'دائري عمودي',
  horizontal_cylinder: 'دائري أفقي',
  square: 'مربع',
  rectangular: 'مستطيل',
  irregular: 'غير منتظم',
};

// cm³ to liters
const cm3ToLiters = (cm3) => cm3 / 1000;

export function calcTotalVolume(type, dims) {
  const { radius, height, length, width, side } = dims;
  switch (type) {
    case TANK_TYPES.VERTICAL_CYLINDER:
      return cm3ToLiters(Math.PI * radius * radius * height);
    case TANK_TYPES.HORIZONTAL_CYLINDER:
      return cm3ToLiters(Math.PI * radius * radius * length);
    case TANK_TYPES.SQUARE:
      return cm3ToLiters(side * side * height);
    case TANK_TYPES.RECTANGULAR:
      return cm3ToLiters(length * width * height);
    default:
      return 0;
  }
}

export function calcVolumeAtHeight(type, dims, liquidHeight) {
  const { radius, height, length, width, side } = dims;
  const h = Math.max(0, liquidHeight);

  switch (type) {
    case TANK_TYPES.VERTICAL_CYLINDER: {
      const clampedH = Math.min(h, height);
      return cm3ToLiters(Math.PI * radius * radius * clampedH);
    }
    case TANK_TYPES.HORIZONTAL_CYLINDER: {
      // Accurate horizontal cylinder formula
      const R = radius;
      const L = length;
      const clampedH = Math.min(Math.max(h, 0), 2 * R);
      if (clampedH <= 0) return 0;
      if (clampedH >= 2 * R) return cm3ToLiters(Math.PI * R * R * L);
      const ratio = (R - clampedH) / R;
      const angle = Math.acos(Math.max(-1, Math.min(1, ratio)));
      const area = R * R * (angle - Math.cos(angle) * Math.sin(angle));
      return cm3ToLiters(area * L);
    }
    case TANK_TYPES.SQUARE: {
      const clampedH = Math.min(h, height);
      return cm3ToLiters(side * side * clampedH);
    }
    case TANK_TYPES.RECTANGULAR: {
      const clampedH = Math.min(h, height);
      return cm3ToLiters(length * width * clampedH);
    }
    default:
      return 0;
  }
}

export function calcHeightAtVolume(type, dims, volumeLiters) {
  const { radius, height, length, width, side } = dims;
  const V = volumeLiters * 1000; // to cm³

  switch (type) {
    case TANK_TYPES.VERTICAL_CYLINDER:
      return Math.min(V / (Math.PI * radius * radius), height);
    case TANK_TYPES.SQUARE:
      return Math.min(V / (side * side), height);
    case TANK_TYPES.RECTANGULAR:
      return Math.min(V / (length * width), height);
    case TANK_TYPES.HORIZONTAL_CYLINDER: {
      // Numerical inversion using bisection
      const total = calcTotalVolume(type, dims);
      if (volumeLiters >= total) return 2 * radius;
      let lo = 0, hi = 2 * radius;
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        const v = calcVolumeAtHeight(type, dims, mid);
        if (v < volumeLiters) lo = mid; else hi = mid;
      }
      return (lo + hi) / 2;
    }
    default:
      return 0;
  }
}

export function calcFromCalibration(table, liquidHeight) {
  if (!table || table.length === 0) return 0;
  const sorted = [...table].sort((a, b) => a.height - b.height);
  if (liquidHeight <= sorted[0].height) return sorted[0].volume;
  if (liquidHeight >= sorted[sorted.length - 1].height) return sorted[sorted.length - 1].volume;
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i], b = sorted[i + 1];
    if (liquidHeight >= a.height && liquidHeight <= b.height) {
      const ratio = (liquidHeight - a.height) / (b.height - a.height);
      return a.volume + ratio * (b.volume - a.volume);
    }
  }
  return 0;
}

export function calcWeight(volumeLiters, densityKgL) {
  return volumeLiters * densityKgL;
}

export function calcFillPercent(current, total) {
  if (!total || total <= 0) return 0;
  return Math.min(100, Math.max(0, (current / total) * 100));
}

// Unit conversions
export const VOLUME_UNITS = {
  liter: { label: 'لتر', toL: 1 },
  m3: { label: 'م³', toL: 1000 },
  gallon: { label: 'جالون (US)', toL: 3.78541 },
  barrel: { label: 'برميل نفط', toL: 158.987 },
};

export const LENGTH_UNITS = {
  cm: { label: 'سم', toCm: 1 },
  m: { label: 'م', toCm: 100 },
  inch: { label: 'إنش', toCm: 2.54 },
  ft: { label: 'قدم', toCm: 30.48 },
};

export const WEIGHT_UNITS = {
  kg: { label: 'كغ', toKg: 1 },
  ton: { label: 'طن', toKg: 1000 },
  lb: { label: 'رطل', toKg: 0.453592 },
};
