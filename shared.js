


const APP_CONFIG = {
  version: '3.1.0',
  baseApiUrl: '/api/v1',          
  refreshIntervalMs: 120_000,     
};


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


function getSidebarHTML() {
  return `
  <aside class="sidebar">
    <div class="sidebar-header">
       
    <img src="logo.png" class="logo-mark" />

    
    
    
      <div class="logo-text">
        <strong>SecureHealth</strong>
        <span>UEM</span>
      </div>
    </div>

    <div class="nav-section">
      <div class="nav-label">Principal</div>
      <a href="index.html"      class="nav-item" id="nav-dashboard">
        <span class="nav-icon"></span> Dashboard
      </a>
      <a href="devices.html"    class="nav-item" id="nav-devices">
        <span class="nav-icon"></span> Dispositivos
        <span class="nav-badge" id="badge-devices">12</span>
      </a>
      <a href="alerts.html"     class="nav-item" id="nav-alerts">
        <span class="nav-icon"></span> Alertas
        <span class="nav-badge" id="badge-alerts">3</span>
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Seguridad</div>
      <a href="policies.html"   class="nav-item" id="nav-policies">
        <span class="nav-icon"></span> Políticas
      </a>
      <a href="compliance.html" class="nav-item" id="nav-compliance">
        <span class="nav-icon"></span> Cumplimiento
      </a>
      <a href="encryption.html" class="nav-item" id="nav-encryption">
        <span class="nav-icon"></span> Cifrado & MFA
      </a>
      <a href="remote.html"     class="nav-item" id="nav-remote">
        <span class="nav-icon"></span> Acciones Remotas
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Clínico</div>
      <a href="byod.html"         class="nav-item" id="nav-byod">
        <span class="nav-icon"></span> BYOD Médico
      </a>
      <a href="apps.html"         class="nav-item" id="nav-apps">
        <span class="nav-icon"></span> Apps Clínicas
      </a>
      <a href="telemedicine.html" class="nav-item" id="nav-telemedicine">
        <span class="nav-icon"></span> Telemedicina
      </a>
    </div>

    <div class="nav-section">
      <div class="nav-label">Administración</div>
      <a href="audit.html"   class="nav-item" id="nav-audit">
        <span class="nav-icon"></span> Auditoría
      </a>
      <a href="reports.html" class="nav-item" id="nav-reports">
        <span class="nav-icon"></span> Reportes
      </a>
      <a href="settings.html" class="nav-item" id="nav-settings">
        <span class="nav-icon"></span> Configuración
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


function getTopbarHTML(pageTitle) {
  return `
  <header class="topbar">
    <div class="topbar-title">${pageTitle}</div>

    <!-- TODO (backend): wire up real search via GET /api/v1/search?q=... -->
    <div class="search-bar" id="topbar-search" style="cursor:text;"
         onclick="API_STUBS.onSearchOpen()">
      &nbsp; Buscar dispositivos, usuarios, políticas…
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


function mountLayout() {
  const page     = location.pathname.split('/').pop() || 'index.html';
  const meta     = NAV_MAP[page] || { title: 'SecureHealth UEM', navId: null };

  
  const wrapper  = document.querySelector('.main');
  if (!wrapper) {
    console.error('[SecureHealth] .main wrapper not found');
    return;
  }
  wrapper.insertAdjacentHTML('afterbegin', getTopbarHTML(meta.title));

  const sidebarMount = document.getElementById('sidebar-mount');
  if (sidebarMount) sidebarMount.outerHTML = getSidebarHTML();

  
  if (meta.navId) {
    const activeLink = document.getElementById(meta.navId);
    if (activeLink) activeLink.classList.add('active');
  }

  
  document.title = `${meta.title} — SecureHealth UEM`;
}


const API_STUBS = {

  
  onSearchOpen() {
    console.log('[STUB] onSearchOpen');
  },

  
  onNotificationsOpen() {
    console.log('[STUB] onNotificationsOpen');
  },

  
  onManualRefresh() {
    console.log('[STUB] onManualRefresh — reload page data');
    location.reload();
  },

  
  onUserMenuOpen() {
    console.log('[STUB] onUserMenuOpen');
  },

  
  async getDashboardStats() {
    console.log('[STUB] getDashboardStats');
    return { totalDevices: 12, compliant: 10, incidents: 2, activeLast7: 6 };
  },

  
  onExportReport(format = 'pdf') {
    console.log('[STUB] onExportReport', { format });
  },

  
  async getDevices(params = {}) {
    console.log('[STUB] getDevices', params);
    return [];
  },

  
  async enrollDevice(payload) {
    console.log('[STUB] enrollDevice', payload);
  },

  
  async getDeviceDetail(deviceId) {
    console.log('[STUB] getDeviceDetail', { deviceId });
  },

  
  async filterDevices(query) {
    console.log('[STUB] filterDevices', { query });
  },

  
  async getAlerts(status = 'active') {
    console.log('[STUB] getAlerts', { status });
    return [];
  },

  
  async resolveAlert(alertId) {
    console.log('[STUB] resolveAlert', { alertId });
  },

  
  async getPolicies() {
    console.log('[STUB] getPolicies');
    return [];
  },

  



  async togglePolicy(policyId, enabled) {
    console.log('[STUB] togglePolicy', { policyId, enabled });
  },

  

  async savePolicy(policyId, payload) {
    console.log('[STUB] savePolicy', { policyId, payload });
  },

  



  async getComplianceSummary() {
    console.log('[STUB] getComplianceSummary');
    return {};
  },


  

  async getEncryptionStatus() {
    console.log('[STUB] getEncryptionStatus');
    return [];
  },

  
  async enforceEncryption(deviceId) {
    console.log('[STUB] enforceEncryption', { deviceId });
  },

  
  async remoteLock(deviceId) {
    console.log('[STUB] remoteLock', { deviceId });
  },

  

  async remoteWipe(deviceId) {
    console.log('[STUB] remoteWipe', { deviceId });
  },

  

  async pushMessage(deviceId, message) {
    console.log('[STUB] pushMessage', { deviceId, message });
  },

  

  async getByodDevices() {
    console.log('[STUB] getByodDevices');
    return [];
  },

 

  async approveByod(requestId) {
    console.log('[STUB] approveByod', { requestId });
  },

 


  async getClinicalApps() {
    console.log('[STUB] getClinicalApps');
    return [];
  },

  



  async pushApp(appId, deviceIds) {
    console.log('[STUB] pushApp', { appId, deviceIds });
  },

  


  async removeApp(appId, deviceId) {
    console.log('[STUB] removeApp', { appId, deviceId });
  },

  
  

  async getTelemedicineSessions() {
    console.log('[STUB] getTelemedicineSessions');
    return [];
  },

  

  async getAuditLog(filters = {}) {
    console.log('[STUB] getAuditLog', filters);
    return [];
  },

  


  async exportAuditLog(format = 'csv') {
    console.log('[STUB] exportAuditLog', { format });
  },

  

  async generateReport(reportType, params = {}) {
    console.log('[STUB] generateReport', { reportType, params });
  },

  

  async saveSettings(payload) {
    console.log('[STUB] saveSettings', payload);
  },
};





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



function openModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.add('open');
}




function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('open');
}




function confirmAction(message, onConfirm) {
  if (window.confirm(message)) onConfirm();
}




function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('es-DO', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}



document.addEventListener('DOMContentLoaded', () => {
  mountLayout();



  if (!document.getElementById('sh-keyframes')) {
    const style = document.createElement('style');
    style.id = 'sh-keyframes';
    style.textContent = `@keyframes fadeInUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`;
    document.head.appendChild(style);
  }
});