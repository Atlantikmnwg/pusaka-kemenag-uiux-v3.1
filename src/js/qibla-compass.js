/**
 * Qibla direction calculator & cross-platform (Android + iOS) device compass.
 * Kaaba coordinates: 21.422487 N, 39.826206 E.
 */

const KAABA_LAT = 21.422487;
const KAABA_LNG = 39.826206;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Computes Great-Circle Qibla bearing in degrees clockwise from True North (0-360)
 * and distance to Makkah in kilometers.
 */
export function calculateQibla(lat, lng) {
  const phi1 = lat * DEG_TO_RAD;
  const phi2 = KAABA_LAT * DEG_TO_RAD;
  const deltaLambda = (KAABA_LNG - lng) * DEG_TO_RAD;

  const y = Math.sin(deltaLambda);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(deltaLambda);
  const bearing = ((Math.atan2(y, x) * RAD_TO_DEG) % 360 + 360) % 360;

  const dLat = phi2 - phi1;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) ** 2;
  const distanceKm = Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

  return {
    bearing: Math.round(bearing * 10) / 10,
    bearingRounded: Math.round(bearing),
    distanceKm
  };
}

/**
 * Returns turn guidance comparing current device heading with Qibla bearing.
 */
export function getTurnInstruction(headingDeg, qiblaBearing) {
  const diff = ((qiblaBearing - headingDeg + 540) % 360) - 180;
  const absDiff = Math.round(Math.abs(diff));

  if (absDiff <= 3) {
    return {
      aligned: true,
      delta: 0,
      text: 'Tepat Menghadap Arah Kiblat'
    };
  }
  if (diff > 0) {
    return {
      aligned: false,
      delta: absDiff,
      text: `Putar ${absDiff}° ke kanan`
    };
  }
  return {
    aligned: false,
    delta: absDiff,
    text: `Putar ${absDiff}° ke kiri`
  };
}

/**
 * Computes clockwise azimuth (0-360 from North) from W3C DeviceOrientation angles
 * without singularity when device lies flat on a table.
 */
export function computeCompassHeading(alpha, beta = 0, gamma = 0, screenAngle = 0) {
  if (typeof alpha !== 'number' || Number.isNaN(alpha)) return null;

  const b = typeof beta === 'number' && !Number.isNaN(beta) ? beta : 0;
  const g = typeof gamma === 'number' && !Number.isNaN(gamma) ? gamma : 0;
  const sAngle = typeof screenAngle === 'number' && !Number.isNaN(screenAngle) ? screenAngle : 0;

  const x = b * DEG_TO_RAD;
  const y = g * DEG_TO_RAD;
  const z = alpha * DEG_TO_RAD;

  let east;
  let north;

  // Use top-edge (+Y) projection when phone is held flat or comfortably tilted;
  // switch to back-of-device (-Z) projection when phone is held upright (>= 60 deg).
  if (Math.abs(b) < 60) {
    const cX = Math.cos(x);
    east = -Math.sin(z) * cX;
    north = Math.cos(z) * cX;
  } else {
    const cY = Math.cos(y);
    const sY = Math.sin(y);
    const sX = Math.sin(x);
    const cZ = Math.cos(z);
    const sZ = Math.sin(z);
    east = -cZ * sY - sZ * sX * cY;
    north = -sZ * sY + cZ * sX * cY;
  }

  let heading = Math.atan2(east, north) * RAD_TO_DEG;
  heading = (heading + sAngle + 360) % 360;
  return (heading + 360) % 360;
}

/**
 * Returns signed shortest angular delta in [-180, 180].
 */
export function shortestAngleDelta(fromDeg, toDeg) {
  return ((toDeg - fromDeg + 540) % 360) - 180;
}

/**
 * Smooths noisy magnetometer angles and tracks continuous cumulative degrees
 * so CSS rotate() never jumps 358 deg across the 0/360 boundary.
 */
export function createAngleSmoother(alpha = 0.28) {
  let initialized = false;
  let smoothedMod = 0;
  let continuousDeg = 0;

  return {
    reset(initialDeg = 0) {
      initialized = false;
      smoothedMod = ((initialDeg % 360) + 360) % 360;
      continuousDeg = smoothedMod;
    },
    update(rawDeg) {
      const normalized = ((rawDeg % 360) + 360) % 360;
      if (!initialized) {
        initialized = true;
        smoothedMod = normalized;
        continuousDeg = normalized;
        return { heading: smoothedMod, continuous: continuousDeg };
      }
      const delta = shortestAngleDelta(smoothedMod, normalized);
      const step = delta * alpha;
      smoothedMod = ((smoothedMod + step) % 360 + 360) % 360;
      continuousDeg += step;
      return { heading: smoothedMod, continuous: continuousDeg };
    }
  };
}

function getScreenAngle() {
  if (typeof window === 'undefined') return 0;
  if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  return typeof window.orientation === 'number' ? window.orientation : 0;
}

/**
 * Manages cross-platform DeviceOrientation compass stream:
 * - iOS: webkitCompassHeading with explicit requestPermission()
 * - Android: prioritizes deviceorientationabsolute and ignores non-absolute events once locked
 * - Desktop / unsupported: falls back after 1500ms to interactive simulation slider
 */
export function createCompassController({ onHeading, onStatusChange, onFallbackNeeded }) {
  let active = false;
  let receivedAnyEvent = false;
  let lockedToAbsolute = false;
  let fallbackTimer = null;
  let relativeEnableTimer = null;
  const smoother = createAngleSmoother(0.28);

  function extractCompassSample(event, isAbsoluteStream) {
    if (typeof event.webkitCompassHeading === 'number' && !Number.isNaN(event.webkitCompassHeading)) {
      return {
        heading: ((event.webkitCompassHeading % 360) + 360) % 360,
        source: 'Kompas iOS'
      };
    }

    const isAbs = isAbsoluteStream || event.absolute === true;
    if (lockedToAbsolute && !isAbs) {
      return null;
    }

    if (typeof event.alpha !== 'number' || Number.isNaN(event.alpha)) {
      return null;
    }

    if (isAbs) {
      lockedToAbsolute = true;
    }

    const heading = computeCompassHeading(event.alpha, event.beta, event.gamma, getScreenAngle());
    if (heading === null) return null;

    return {
      heading,
      source: isAbs
        ? 'Kompas Magnetik Android (Absolute)'
        : 'Sensor Orientasi Relatif (gerakkan ponsel membentuk angka 8 untuk kalibrasi)'
    };
  }

  function handleAbsoluteEvent(event) {
    if (!active) return;
    const sample = extractCompassSample(event, true);
    if (!sample) return;
    deliverSample(sample);
  }

  function handleStandardEvent(event) {
    if (!active) return;
    const sample = extractCompassSample(event, false);
    if (!sample) return;
    deliverSample(sample);
  }

  function deliverSample(sample) {
    receivedAnyEvent = true;
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    const smoothed = smoother.update(sample.heading);
    onHeading(smoothed.heading, smoothed.continuous, sample.source);
  }

  function cleanupListeners() {
    window.removeEventListener('deviceorientationabsolute', handleAbsoluteEvent, true);
    window.removeEventListener('deviceorientation', handleStandardEvent, true);
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (relativeEnableTimer) {
      clearTimeout(relativeEnableTimer);
      relativeEnableTimer = null;
    }
  }

  function stop() {
    active = false;
    lockedToAbsolute = false;
    cleanupListeners();
    onStatusChange('idle', 'Kompas perangkat dimatikan. Anda tetap dapat melihat sudut kiblat atau memakai simulasi arah hadap.');
  }

  async function start() {
    if (active) {
      stop();
      return;
    }

    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      onStatusChange('unsupported', 'Browser atau perangkat ini tidak mendukung sensor kompas. Gunakan penggeser simulasi arah hadap di bawah.');
      onFallbackNeeded();
      return;
    }

    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const result = await DeviceOrientationEvent.requestPermission();
        if (result !== 'granted') {
          onStatusChange('denied', 'Izin sensor kompas ditolak. Izinkan akses orientasi di pengaturan browser atau gunakan simulasi arah hadap.');
          onFallbackNeeded();
          return;
        }
      } catch {
        onStatusChange('denied', 'Tidak dapat meminta izin kompas perangkat. Gunakan simulasi arah hadap di bawah.');
        onFallbackNeeded();
        return;
      }
    }

    active = true;
    receivedAnyEvent = false;
    lockedToAbsolute = false;
    smoother.reset(0);
    onStatusChange('listening', 'Mencari sinyal sensor kompas perangkat…');

    const supportsAbsolute = 'ondeviceorientationabsolute' in window;
    if (supportsAbsolute) {
      window.addEventListener('deviceorientationabsolute', handleAbsoluteEvent, true);
      // Wait 600ms before attaching standard listener so Android absolute stream wins cleanly
      relativeEnableTimer = window.setTimeout(() => {
        if (active && !lockedToAbsolute) {
          window.addEventListener('deviceorientation', handleStandardEvent, true);
        }
      }, 600);
    } else {
      window.addEventListener('deviceorientation', handleStandardEvent, true);
    }

    fallbackTimer = window.setTimeout(() => {
      if (!receivedAnyEvent && active) {
        stop();
        onStatusChange(
          'no-sensor',
          'Perangkat ini tidak mengirimkan sensor kompas (magnetometer) atau akses sensor memerlukan HTTPS. Gunakan simulasi arah hadap di bawah.'
        );
        onFallbackNeeded();
      }
    }, 1500);
  }

  return {
    start,
    stop,
    isActive: () => active
  };
}
