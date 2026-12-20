'use strict';

// Keep the snapshot and editor on the monitor targeted at shortcut time.
// The pointer uses Electron's DIP coordinates, including negative positions.
function captureDisplay(screen, lastClickId, fallback, platform = process.platform) {
  const displays = screen.getAllDisplays();
  if (displays.length <= 1) return displays[0] || screen.getPrimaryDisplay();
  if (platform === 'win32') {
    try {
      const point = screen.getCursorScreenPoint();
      if (Number.isFinite(point.x) && Number.isFinite(point.y)) {
        return screen.getDisplayNearestPoint(point);
      }
    } catch { /* use the last known display if Windows cannot read the cursor */ }
  }
  return displays.find(d => d.id === lastClickId) || fallback();
}

module.exports = { captureDisplay };
