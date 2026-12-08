/**
 * Astronomical solar-position prayer time calculator for Indonesia.
 * Supports:
 *  - "kemenag": Kementerian Agama RI (Fajr 20°, Isha 18°, ihtiyat +2 min)
 *  - "khgt": Muhammadiyah / KHGT (Fajr 18°, Isha 18°, ihtiyat +1 min)
 */

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export const PRAYER_METHODS = {
  kemenag: {
    id: 'kemenag',
    label: 'Kemenag RI',
    description: 'Standar Kementerian Agama RI (Subuh 20°, Isya 18°, ihtiyat +2 menit).',
    fajrAngle: 20,
    ishaAngle: 18,
    ihtiyatMinutes: 2,
    hijriNote: 'Penanggalan Hijriah merujuk kalender resmi Kemenag RI'
  },
  khgt: {
    id: 'khgt',
    label: 'Muhammadiyah (KHGT)',
    description: 'Kriteria Muhammadiyah & Kalender Hijriah Global Tunggal (Subuh 18°, Isya 18°, ihtiyat +1 menit).',
    fajrAngle: 18,
    ishaAngle: 18,
    ihtiyatMinutes: 1,
    hijriNote: 'Penanggalan Hijriah merujuk prinsip hisab global KHGT'
  }
};

function fixAngle(angle) {
  let a = angle - 360 * Math.floor(angle / 360);
  return a < 0 ? a + 360 : a;
}

function fixHour(hour) {
  let h = hour - 24 * Math.floor(hour / 24);
  return h < 0 ? h + 24 : h;
}

function toJulianDate(year, month, day) {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

function sunPosition(jd) {
  const d = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const l = fixAngle(q + 1.915 * Math.sin(g * DEG_TO_RAD) + 0.020 * Math.sin(2 * g * DEG_TO_RAD));

  const e = 23.439 - 0.00000036 * d;
  const ra = Math.atan2(
    Math.cos(e * DEG_TO_RAD) * Math.sin(l * DEG_TO_RAD),
    Math.cos(l * DEG_TO_RAD)
  ) * RAD_TO_DEG / 15;

  const declination = Math.asin(Math.sin(e * DEG_TO_RAD) * Math.sin(l * DEG_TO_RAD)) * RAD_TO_DEG;
  const equationOfTime = q / 15 - fixHour(ra);

  return { declination, equationOfTime };
}

function sunAngleTime(jd, lat, angle, direction) {
  const { declination, equationOfTime } = sunPosition(jd);
  const midday = fixHour(12 - equationOfTime);
  const numerator = -Math.sin(angle * DEG_TO_RAD) - Math.sin(lat * DEG_TO_RAD) * Math.sin(declination * DEG_TO_RAD);
  const denominator = Math.cos(lat * DEG_TO_RAD) * Math.cos(declination * DEG_TO_RAD);
  const cosHa = Math.min(1, Math.max(-1, numerator / denominator));
  const t = Math.acos(cosHa) * RAD_TO_DEG / 15;
  return midday + (direction === 'ccw' ? -t : t);
}

function asrTime(jd, lat, shadowFactor = 1) {
  const { declination, equationOfTime } = sunPosition(jd);
  const midday = fixHour(12 - equationOfTime);
  const angle = -Math.atan(1 / (shadowFactor + Math.tan(Math.abs(lat - declination) * DEG_TO_RAD))) * RAD_TO_DEG;
  const numerator = -Math.sin(angle * DEG_TO_RAD) - Math.sin(lat * DEG_TO_RAD) * Math.sin(declination * DEG_TO_RAD);
  const denominator = Math.cos(lat * DEG_TO_RAD) * Math.cos(declination * DEG_TO_RAD);
  const cosHa = Math.min(1, Math.max(-1, numerator / denominator));
  const t = Math.acos(cosHa) * RAD_TO_DEG / 15;
  return midday + t;
}

function decimalHoursToMinutes(hours, lng, tz, ihtiyat = 0, isSunrise = false) {
  const shifted = hours + tz - lng / 15;
  const totalMinutes = Math.round(fixHour(shifted) * 60) + (isSunrise ? -1 : ihtiyat);
  return ((totalMinutes % 1440) + 1440) % 1440;
}

export function formatMinutesToHHMM(totalMinutes) {
  const hrs = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/**
 * Computes prayer schedule for a given date, coordinates, timezone offset, and method.
 * @param {object} params
 * @param {Date} params.date
 * @param {number} params.lat
 * @param {number} params.lng
 * @param {number} params.tz
 * @param {'kemenag'|'khgt'} params.methodKey
 */
export function calculatePrayerTimes({ date = new Date(), lat, lng, tz = 7, methodKey = 'kemenag' }) {
  const method = PRAYER_METHODS[methodKey] || PRAYER_METHODS.kemenag;
  const jdBase = toJulianDate(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);

  const fajrH = sunAngleTime(jdBase + 5 / 24, lat, method.fajrAngle, 'ccw');
  const sunriseH = sunAngleTime(jdBase + 6 / 24, lat, 0.833, 'ccw');
  const dhuhrH = fixHour(12 - sunPosition(jdBase + 12 / 24).equationOfTime);
  const asrH = asrTime(jdBase + 15 / 24, lat, 1);
  const maghribH = sunAngleTime(jdBase + 18 / 24, lat, 0.833, 'cw');
  const ishaH = sunAngleTime(jdBase + 19 / 24, lat, method.ishaAngle, 'cw');

  const subuhMin = decimalHoursToMinutes(fajrH, lng, tz, method.ihtiyatMinutes, false);
  const imsakMin = ((subuhMin - 10) + 1440) % 1440;
  const terbitMin = decimalHoursToMinutes(sunriseH, lng, tz, 0, true);
  const dzuhurMin = decimalHoursToMinutes(dhuhrH, lng, tz, method.ihtiyatMinutes, false);
  const asharMin = decimalHoursToMinutes(asrH, lng, tz, method.ihtiyatMinutes, false);
  const maghribMin = decimalHoursToMinutes(maghribH, lng, tz, method.ihtiyatMinutes, false);
  const isyaMin = decimalHoursToMinutes(ishaH, lng, tz, method.ihtiyatMinutes, false);

  const entries = [
    { key: 'imsak', label: 'Imsak', minutes: imsakMin, time: formatMinutesToHHMM(imsakMin), isFardhu: false },
    { key: 'subuh', label: 'Subuh', minutes: subuhMin, time: formatMinutesToHHMM(subuhMin), isFardhu: true },
    { key: 'terbit', label: 'Terbit', minutes: terbitMin, time: formatMinutesToHHMM(terbitMin), isFardhu: false },
    { key: 'dzuhur', label: 'Dzuhur', minutes: dzuhurMin, time: formatMinutesToHHMM(dzuhurMin), isFardhu: true },
    { key: 'ashar', label: 'Ashar', minutes: asharMin, time: formatMinutesToHHMM(asharMin), isFardhu: true },
    { key: 'maghrib', label: 'Maghrib', minutes: maghribMin, time: formatMinutesToHHMM(maghribMin), isFardhu: true },
    { key: 'isya', label: 'Isya', minutes: isyaMin, time: formatMinutesToHHMM(isyaMin), isFardhu: true }
  ];

  return { method, entries };
}

/**
 * Determines the current time in the selected Indonesian timezone and finds the next prayer.
 */
export function getNextPrayerStatus(entries, tz = 7, now = new Date()) {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const targetDate = new Date(utcMs + tz * 3600000);
  const currentSeconds =
    targetDate.getHours() * 3600 + targetDate.getMinutes() * 60 + targetDate.getSeconds();

  const mainEntries = entries.filter((item) => item.key !== 'imsak' && item.key !== 'terbit');
  let nextEntry = mainEntries.find((item) => item.minutes * 60 > currentSeconds);
  let diffSeconds;

  if (nextEntry) {
    diffSeconds = nextEntry.minutes * 60 - currentSeconds;
  } else {
    nextEntry = mainEntries[0];
    diffSeconds = 86400 - currentSeconds + nextEntry.minutes * 60;
  }

  const hrs = Math.floor(diffSeconds / 3600);
  const mins = Math.floor((diffSeconds % 3600) / 60);
  const secs = diffSeconds % 60;

  return {
    nextKey: nextEntry.key,
    nextLabel: nextEntry.label,
    nextTime: nextEntry.time,
    countdown: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    localClock: `${String(targetDate.getHours()).padStart(2, '0')}:${String(targetDate.getMinutes()).padStart(2, '0')}`
  };
}

export function formatIndonesianDates(date = new Date()) {
  const gregorian = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);

  let hijri = '';
  try {
    hijri = new Intl.DateTimeFormat('id-ID-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  } catch {
    hijri = 'Kalender Hijriah';
  }

  return { gregorian, hijri };
}

/**
 * Infers Indonesia WIB/WITA/WIT offset from longitude.
 */
export function inferIndonesiaTimezone(lng) {
  if (lng >= 127.5) return { tz: 9, tzLabel: 'WIT' };
  if (lng >= 114.5) return { tz: 8, tzLabel: 'WITA' };
  return { tz: 7, tzLabel: 'WIB' };
}

/**
 * Finds the nearest known Indonesian city within 120 km, or returns null.
 */
export function findNearestCity(lat, lng, cities) {
  let nearest = null;
  let minDistance = Infinity;
  for (const city of cities) {
    const dLat = (city.lat - lat) * DEG_TO_RAD;
    const dLng = (city.lng - lng) * DEG_TO_RAD;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat * DEG_TO_RAD) * Math.cos(city.lat * DEG_TO_RAD) * Math.sin(dLng / 2) ** 2;
    const distKm = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (distKm < minDistance) {
      minDistance = distKm;
      nearest = city;
    }
  }
  return minDistance <= 120 ? { city: nearest, distanceKm: Math.round(minDistance) } : null;
}
