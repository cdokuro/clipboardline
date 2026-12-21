'use strict';
// Small on-screen notice for results announced while the RavenBoard window is hidden
// (barcode scan, OCR, save after a capture). Windows toasts are often turned off
// system-wide (Settings > Notifications), and then those results vanished silently.
// This window never takes focus, ignores the mouse and hides itself after a few seconds.

const LIFETIME = 4500;
const WIDTH = 620, HEIGHT = 72, MARGIN = 28;

const escapeHtml = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function noticePage(text) {
  return '<!doctype html><html><head><meta charset="utf-8">'
    + '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'">'
    + '<style>html,body{margin:0;height:100%;background:transparent;overflow:hidden;font:14px "Segoe UI",system-ui,sans-serif}'
    + 'div{box-sizing:border-box;height:100%;display:flex;align-items:center;gap:10px;padding:0 18px;border-radius:12px;'
    + 'background:rgba(24,25,29,.96);color:#f2f2f2;border:1px solid rgba(167,139,250,.55);box-shadow:0 6px 24px rgba(0,0,0,.45)}'
    + 'b{color:#a78bfa;font-weight:600;flex:none}span{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word;line-height:1.35}</style></head>'
    + '<body><div><b>RavenBoard</b><span>' + escapeHtml(text) + '</span></div></body></html>';
}

function createNoticeHud({ BrowserWindow, screen, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let win = null, timer = null;
  const ensure = () => {
    if (win && !win.isDestroyed()) return win;
    win = new BrowserWindow({
      width: WIDTH, height: HEIGHT, show: false, frame: false, transparent: true, resizable: false,
      movable: false, minimizable: false, maximizable: false, fullscreenable: false, focusable: false,
      skipTaskbar: true, alwaysOnTop: true, hasShadow: false, backgroundColor: '#00000000',
      webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false, spellcheck: false }
    });
    win.setAlwaysOnTop(true, 'screen-saver');
    win.setIgnoreMouseEvents(true);
    win.on('closed', () => { win = null; });
    return win;
  };
  const show = async text => {
    const target = ensure();
    const display = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
    const area = display.workArea || display.bounds;
    target.setBounds({ x: Math.round(area.x + (area.width - WIDTH) / 2), y: Math.round(area.y + area.height - HEIGHT - MARGIN), width: WIDTH, height: HEIGHT });
    await target.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(noticePage(text)));
    if (target.isDestroyed()) return;
    target.showInactive();
    if (timer) clearTimer(timer);
    timer = setTimer(() => { timer = null; if (win && !win.isDestroyed()) win.hide(); }, LIFETIME);
    timer?.unref?.();
  };
  const hud = text => { void show(String(text || '')).catch(() => {}); };
  hud.dispose = () => { if (timer) clearTimer(timer); timer = null; if (win && !win.isDestroyed()) win.destroy(); win = null; };
  hud.window = () => win;
  return hud;
}

module.exports = { createNoticeHud, noticePage };
