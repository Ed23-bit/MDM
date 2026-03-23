/**
 * SecureHealth UEM — shared.js
 *
 * Responsibilities:
 *  1. Inject the sidebar + topbar HTML into every page
 *  2. Mark the correct nav item as active based on current page
 *  3. Export stub functions that backend devs will implement
 *
 * HOW TO USE (backend devs):
 *  - Each page imports this file via <script src="../shared.js"></script>
 *  - Override the API_STUBS object with real fetch calls
 *  - Each button/action already calls the matching stub function
 */

// ─── Configuration ─────────────────────────────────────────────────────────
const APP_CONFIG = {
  version: '3.1.0',
  baseApiUrl: '/api/v1',          // TODO (backend): update to real API base URL
  refreshIntervalMs: 120_000,     // auto-refresh interval (2 min)
};

// ─── Navigation map ─────────────────────────────────────────────────────────
// Maps page filename → { title, navId }
const NAV_MAP = {
  'index.html':        { title: 'Dashboard General',       navId: 'nav-dashboard' },
  'devices.html':      { title: 'Dispositivos',            navId: 'nav-devices' },
  'alerts.html':       { title: 'Alertas',                 navId: 'nav-alerts' },
  'policies.html':     { title: 'Políticas de Seguridad',  navId: 'nav-policies' },
  'compliance.html':   { title: 'Cumplimiento',            navId: 'nav-compliance' },
  'encryption.html':   { title: 'Cifrado & MFA',           navId: 'nav-encryption' },
  'remote.html':       { title: 'Acciones Remotas',        navId: 'nav-remote' },
  'byod.html':         { title: 'BYOD Médico',             navId: 'nav-byod' },
  'apps.html':         { title: 'Apps Clínicas',           navId: 'nav-apps' },
  'telemedicine.html': { title: 'Telemedicina',            navId: 'nav-telemedicine' },
  'audit.html':        { title: 'Auditoría',               navId: 'nav-audit' },
  'reports.html':      { title: 'Reportes',                navId: 'nav-reports' },
  'settings.html':     { title: 'Configuración',           navId: 'nav-settings' },
};

// ─── Sidebar HTML template ────────────────────────────────────────────────
function getSidebarHTML() {
  return `
  <aside class="sidebar">
    <div class="sidebar-header">
      <svg class="logo-mark" viewBox="0 0 34 34" fill="none">
        <rect width="34" height="34" rx="8" fill="#0078d4"/>
        <path d="M9 17 Q9 9 17 9 Q25 9 25 17 Q25 25 17 25"
              stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="17" cy="9" r="2" fill="#f7941d"/>
        <circle cx="25" cy="17" r="2" fill="#f7941d"/>
        <path d="M14 17 L16 19 L20 15"
              stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="logo-text">
        <strong>SecureHealth</strong>
        <span>UEM Platform</span>
      </div>
    </div>

    <div class="nav-section">
      <div class="nav-label">Principal</div>
      <a href="index.html"      class="nav-item" id="nav-dashboard">
        <span class="nav-icon">📊</span> Dashboard
      </a>
      <a href="devices.html"    class="nav-item" id="nav-devices">
        <span class="nav-icon">📱</span> Dispositivos
        <span class="nav-badge" id="badge-devices">12</span>
      </a>
      <a href="alerts.html"     class="nav-item" id="nav-alerts">
        <span class="nav-icon">🔔</span> Alertas
        <span class="nav-badge" id="badge-alerts">3</span>
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Seguridad</div>
      <a href="policies.html"   class="nav-item" id="nav-policies">
        <span class="nav-icon">🛡️</span> Políticas
      </a>
      <a href="compliance.html" class="nav-item" id="nav-compliance">
        <span class="nav-icon">✅</span> Cumplimiento
      </a>
      <a href="encryption.html" class="nav-item" id="nav-encryption">
        <span class="nav-icon">🔒</span> Cifrado & MFA
      </a>
      <a href="remote.html"     class="nav-item" id="nav-remote">
        <span class="nav-icon">⚡</span> Acciones Remotas
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Clínico</div>
      <a href="byod.html"         class="nav-item" id="nav-byod">
        <span class="nav-icon">🏥</span> BYOD Médico
      </a>
      <a href="apps.html"         class="nav-item" id="nav-apps">
        <span class="nav-icon">⚕️</span> Apps Clínicas
      </a>
      <a href="telemedicine.html" class="nav-item" id="nav-telemedicine">
        <span class="nav-icon">💻</span> Telemedicina
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Administración</div>
      <a href="audit.html"   class="nav-item" id="nav-audit">
        <span class="nav-icon">📋</span> Auditoría
      </a>
      <a href="reports.html" class="nav-item" id="nav-reports">
        <span class="nav-icon">📈</span> Reportes
      </a>
      <a href="settings.html" class="nav-item" id="nav-settings">
        <span class="nav-icon">⚙️</span> Configuración
      </a>
    </div>

    <div class="sidebar-footer">
      <div style="font-size:12px;font-weight:600;color:var(--text);margin-bottom:4px;">
        Certificaciones activas
      </div>
      <div class="compliance-badges">
        <span class="c-badge hipaa">HIPAA</span>
        <span class="c-badge gdpr">GDPR</span>
        <span class="c-badge iso">ISO 27001</span>
      </div>
      <div style="margin-top:8px;font-size:10px;">
        v${APP_CONFIG.version} · Licencia SaaS · $5/disp/mes
      </div>
    </div>
  </aside>`;
}

// ─── Topbar HTML template ──────────────────────────────────────────────────
function getTopbarHTML(pageTitle) {
  return `
  <header class="topbar">
    <div class="topbar-title">${pageTitle}</div>

    <!-- TODO (backend): wire up real search via GET /api/v1/search?q=... -->
    <div class="search-bar" id="topbar-search" style="cursor:text;"
         onclick="API_STUBS.onSearchOpen()">
      🔍&nbsp; Buscar dispositivos, usuarios, políticas…
    </div>

    <div class="topbar-actions">
      <!-- TODO (backend): fetch unread notifications via GET /api/v1/notifications -->
      <div class="icon-btn" id="btn-notifications"
           onclick="API_STUBS.onNotificationsOpen()"
           data-tooltip="Notificaciones">
        🔔<span class="notif-dot" id="notif-dot"></span>
      </div>

      <!-- TODO (backend): trigger a manual data refresh -->
      <div class="icon-btn" id="btn-refresh"
           onclick="API_STUBS.onManualRefresh()"
           data-tooltip="Actualizar datos">
        🔄
      </div>

      <!-- TODO (backend): open user profile / session info -->
      <div class="user-pill" id="btn-user-menu"
           onclick="API_STUBS.onUserMenuOpen()">
        <div class="avatar" id="user-avatar">AD</div>
        <span id="user-name">Admin</span>
      </div>
    </div>
  </header>`;
}

// ─── Mount layout ──────────────────────────────────────────────────────────
function mountLayout() {
  const page     = location.pathname.split('/').pop() || 'index.html';
  const meta     = NAV_MAP[page] || { title: 'SecureHealth UEM', navId: null };

  // Inject sidebar + topbar before the .content div
  const wrapper  = document.querySelector('.main');
  if (!wrapper) {
    console.error('[SecureHealth] .main wrapper not found');
    return;
  }
  wrapper.insertAdjacentHTML('afterbegin', getTopbarHTML(meta.title));

  const sidebarMount = document.getElementById('sidebar-mount');
  if (sidebarMount) sidebarMount.outerHTML = getSidebarHTML();

  // Mark active nav item
  if (meta.navId) {
    const activeLink = document.getElementById(meta.navId);
    if (activeLink) activeLink.classList.add('active');
  }

  // Update document title
  document.title = `${meta.title} — SecureHealth UEM`;
}

// ─── API Stubs ─────────────────────────────────────────────────────────────
/**
 * BACKEND DEV INSTRUCTIONS:
 *
 * Replace each stub with a real implementation.
 * Every stub receives typed parameters and should return a Promise.
 * Stubs that currently just log will show a "[STUB]" prefix in the console.
 *
 * Pattern to follow:
 *   async onSomeAction(params) {
 *     const res = await fetch(`${APP_CONFIG.baseApiUrl}/endpoint`, {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json', ...authHeaders() },
 *       body: JSON.stringify(params),
 *     });
 *     return res.json();
 *   }
 */
const API_STUBS = {

  // ── Global UI ──────────────────────────────────────────────────────────
  /** Opens a search overlay. Backend: GET /api/v1/search?q=<query> */
  onSearchOpen() {
    console.log('[STUB] onSearchOpen');
  },

  /** Opens notifications panel. Backend: GET /api/v1/notifications */
  onNotificationsOpen() {
    console.log('[STUB] onNotificationsOpen');
  },

  /** Manual data refresh for current page. */
  onManualRefresh() {
    console.log('[STUB] onManualRefresh — reload page data');
    location.reload();
  },

  /** Opens user menu / profile dropdown. Backend: GET /api/v1/session */
  onUserMenuOpen() {
    console.log('[STUB] onUserMenuOpen');
  },

  // ── Dashboard ──────────────────────────────────────────────────────────
  /** Fetch KPI stats. Backend: GET /api/v1/dashboard/stats */
  async getDashboardStats() {
    console.log('[STUB] getDashboardStats');
    return { totalDevices: 12, compliant: 10, incidents: 2, activeLast7: 6 };
  },

  /** Export dashboard report. Backend: POST /api/v1/reports/export */
  onExportReport(format = 'pdf') {
    console.log('[STUB] onExportReport', { format });
  },

  // ── Devices ────────────────────────────────────────────────────────────
  /** Fetch device list. Backend: GET /api/v1/devices?page=&limit=&filter= */
  async getDevices(params = {}) {
    console.log('[STUB] getDevices', params);
    return [];
  },

  /** Enroll a new device. Backend: POST /api/v1/devices/enroll */
  async enrollDevice(payload) {
    console.log('[STUB] enrollDevice', payload);
  },

  /** View single device detail. Backend: GET /api/v1/devices/:id */
  async getDeviceDetail(deviceId) {
    console.log('[STUB] getDeviceDetail', { deviceId });
  },

  /** Filter/search devices. Backend: GET /api/v1/devices?search=<q> */
  async filterDevices(query) {
    console.log('[STUB] filterDevices', { query });
  },

  // ── Alerts ─────────────────────────────────────────────────────────────
  /** Fetch active alerts. Backend: GET /api/v1/alerts?status=active */
  async getAlerts(status = 'active') {
    console.log('[STUB] getAlerts', { status });
    return [];
  },

  /** Dismiss/resolve an alert. Backend: PATCH /api/v1/alerts/:id { status: 'resolved' } */
  async resolveAlert(alertId) {
    console.log('[STUB] resolveAlert', { alertId });
  },

  // ── Policies ───────────────────────────────────────────────────────────
  /** Fetch all policies. Backend: GET /api/v1/policies */
  async getPolicies() {
    console.log('[STUB] getPolicies');
    return [];
  },

  /** Toggle a policy on/off. Backend: PATCH /api/v1/policies/:id { enabled: bool } */
  async togglePolicy(policyId, enabled) {
    console.log('[STUB] togglePolicy', { policyId, enabled });
  },

  /** Save policy changes. Backend: PUT /api/v1/policies/:id */
  async savePolicy(policyId, payload) {
    console.log('[STUB] savePolicy', { policyId, payload });
  },

  // ── Compliance ─────────────────────────────────────────────────────────
  /** Fetch compliance overview. Backend: GET /api/v1/compliance/summary */
  async getComplianceSummary() {
    console.log('[STUB] getComplianceSummary');
    return {};
  },

  // ── Encryption / MFA ───────────────────────────────────────────────────
  /** Get encryption status per device. Backend: GET /api/v1/encryption/status */
  async getEncryptionStatus() {
    console.log('[STUB] getEncryptionStatus');
    return [];
  },

  /** Force enable encryption on a device. Backend: POST /api/v1/devices/:id/encrypt */
  async enforceEncryption(deviceId) {
    console.log('[STUB] enforceEncryption', { deviceId });
  },

  // ── Remote Actions ─────────────────────────────────────────────────────
  /** Lock a device remotely. Backend: POST /api/v1/devices/:id/lock */
  async remoteLock(deviceId) {
    console.log('[STUB] remoteLock', { deviceId });
  },

  /** Wipe a device remotely. Backend: POST /api/v1/devices/:id/wipe */
  async remoteWipe(deviceId) {
    console.log('[STUB] remoteWipe', { deviceId });
  },

  /** Push a message to a device. Backend: POST /api/v1/devices/:id/message */
  async pushMessage(deviceId, message) {
    console.log('[STUB] pushMessage', { deviceId, message });
  },

  // ── BYOD ───────────────────────────────────────────────────────────────
  /** Fetch BYOD device list. Backend: GET /api/v1/devices?type=byod */
  async getByodDevices() {
    console.log('[STUB] getByodDevices');
    return [];
  },

  /** Approve a BYOD enrollment request. Backend: POST /api/v1/byod/:id/approve */
  async approveByod(requestId) {
    console.log('[STUB] approveByod', { requestId });
  },

  // ── Clinical Apps ──────────────────────────────────────────────────────
  /** Fetch clinical app catalog. Backend: GET /api/v1/apps */
  async getClinicalApps() {
    console.log('[STUB] getClinicalApps');
    return [];
  },

  /** Push an app to a device. Backend: POST /api/v1/apps/:appId/push */
  async pushApp(appId, deviceIds) {
    console.log('[STUB] pushApp', { appId, deviceIds });
  },

  /** Remove an app from a device. Backend: DELETE /api/v1/apps/:appId/device/:deviceId */
  async removeApp(appId, deviceId) {
    console.log('[STUB] removeApp', { appId, deviceId });
  },

  // ── Telemedicine ───────────────────────────────────────────────────────
  /** Fetch telemedicine sessions. Backend: GET /api/v1/telemedicine/sessions */
  async getTelemedicineSessions() {
    console.log('[STUB] getTelemedicineSessions');
    return [];
  },

  // ── Audit ──────────────────────────────────────────────────────────────
  /** Fetch audit log entries. Backend: GET /api/v1/audit?from=&to=&page= */
  async getAuditLog(filters = {}) {
    console.log('[STUB] getAuditLog', filters);
    return [];
  },

  /** Export audit log. Backend: POST /api/v1/audit/export */
  async exportAuditLog(format = 'csv') {
    console.log('[STUB] exportAuditLog', { format });
  },

  // ── Reports ────────────────────────────────────────────────────────────
  /** Generate a report. Backend: POST /api/v1/reports/generate */
  async generateReport(reportType, params = {}) {
    console.log('[STUB] generateReport', { reportType, params });
  },

  // ── Settings ───────────────────────────────────────────────────────────
  /** Save global settings. Backend: PUT /api/v1/settings */
  async saveSettings(payload) {
    console.log('[STUB] saveSettings', payload);
  },
};

// ─── Utility helpers (available on all pages) ─────────────────────────────

/** Show a small toast notification */
function showToast(message, type = 'info') {
  const colors = { info: '#0078d4', success: '#107c10', error: '#d13438', warning: '#f7941d' };
  const toast  = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:9999;
    background:${colors[type]};color:#fff;
    padding:10px 18px;border-radius:8px;
    font-size:13px;font-weight:600;font-family:inherit;
    box-shadow:0 4px 16px rgba(0,0,0,0.2);
    animation:fadeInUp 0.25s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/** Open a modal by id */
function openModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.add('open');
}

/** Close a modal by id */
function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('open');
}

/** Confirm dialog wrapper (replace with a custom modal if desired) */
function confirmAction(message, onConfirm) {
  if (window.confirm(message)) onConfirm();
}

/** Format a date string for display */
function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('es-DO', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

// ─── Bootstrap ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  mountLayout();

  // Add fadeInUp keyframe once
  if (!document.getElementById('sh-keyframes')) {
    const style = document.createElement('style');
    style.id = 'sh-keyframes';
    style.textContent = `@keyframes fadeInUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`;
    document.head.appendChild(style);
  }
});