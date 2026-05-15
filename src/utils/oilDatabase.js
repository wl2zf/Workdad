export const OIL_DATABASE = [
  { id: 1,  name: 'زيت هيدروليك 32',        density: 0.870, category: 'هيدروليك' },
  { id: 2,  name: 'زيت هيدروليك 46',        density: 0.875, category: 'هيدروليك' },
  { id: 3,  name: 'زيت هيدروليك 68',        density: 0.880, category: 'هيدروليك' },
  { id: 4,  name: 'زيت هيدروليك 100',       density: 0.885, category: 'هيدروليك' },
  { id: 5,  name: 'زيت محرك 5W-30',         density: 0.860, category: 'محرك' },
  { id: 6,  name: 'زيت محرك 10W-40',        density: 0.865, category: 'محرك' },
  { id: 7,  name: 'زيت محرك 15W-40',        density: 0.870, category: 'محرك' },
  { id: 8,  name: 'زيت محرك 20W-50',        density: 0.878, category: 'محرك' },
  { id: 9,  name: 'زيت علبة تروس 80W-90',   density: 0.895, category: 'تروس' },
  { id: 10, name: 'زيت علبة تروس 85W-140',  density: 0.900, category: 'تروس' },
  { id: 11, name: 'زيت كمبروسور',            density: 0.875, category: 'صناعي' },
  { id: 12, name: 'زيت قطع معادن',           density: 0.880, category: 'صناعي' },
  { id: 13, name: 'زيت تربينة 32',           density: 0.870, category: 'صناعي' },
  { id: 14, name: 'زيت تربينة 46',           density: 0.875, category: 'صناعي' },
  { id: 15, name: 'زيت تربينة 68',           density: 0.880, category: 'صناعي' },
  { id: 16, name: 'شحم صناعي',              density: 0.900, category: 'شحوم' },
  { id: 17, name: 'ديزل',                   density: 0.840, category: 'وقود' },
  { id: 18, name: 'مازوت (سولار)',           density: 0.860, category: 'وقود' },
  { id: 19, name: 'بنزين',                  density: 0.750, category: 'وقود' },
  { id: 20, name: 'زيت بروتكتو',            density: 0.872, category: 'صناعي' },
];

export const OIL_CATEGORIES = [...new Set(OIL_DATABASE.map(o => o.category))];

export function getOilByName(name) {
  return OIL_DATABASE.find(o => o.name === name);
}
