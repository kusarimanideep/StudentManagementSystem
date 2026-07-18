const API_BASE = '/students';
const AUTH_BASE = '/auth';
const USERS_BASE = '/users';
const ATTENDANCE_BASE = '/attendance';
const MFA_DEMO_CODE = '123456';

const ROLE_NAV = {
    ROLE_SUPER_ADMIN: [
        { view: 'dashboard-super', icon: 'fa-chart-line', label: 'System Dashboard' },
        { view: 'permission-matrix', icon: 'fa-table-cells', label: 'Permission Matrix' },
        { view: 'budget-overview', icon: 'fa-indian-rupee-sign', label: 'Budget Overview' },
        { view: 'audit-log', icon: 'fa-list-check', label: 'Audit Log' },
        { view: 'ip-whitelist', icon: 'fa-network-wired', label: 'IP Whitelist' },
        { view: 'user-management', icon: 'fa-user-gear', label: 'Manage Users' },
        { view: 'admissions', icon: 'fa-file-signature', label: 'Admissions' },
        { view: 'communications', icon: 'fa-comments', label: 'Communications' },
        { view: 'students', icon: 'fa-user-graduate', label: 'Students' },
        { divider: true },
        { action: 'change-password', icon: 'fa-key', label: 'Change Password' },
        { action: 'logout', icon: 'fa-right-from-bracket', label: 'Logout', danger: true }
    ],
    ROLE_ADMIN: [
        { view: 'dashboard-staff', icon: 'fa-gauge-high', label: 'Staff Dashboard' },
        { view: 'enrollment-wizard', icon: 'fa-wand-magic-sparkles', label: 'Enrollment Wizard' },
        { view: 'fee-terminal', icon: 'fa-credit-card', label: 'Fee Terminal' },
        { view: 'attendance-overview', icon: 'fa-clipboard-user', label: 'Attendance' },
        { view: 'user-management', icon: 'fa-user-gear', label: 'Manage Users' },
        { view: 'profile-editor', icon: 'fa-id-card', label: 'Profile Editor' },
        { view: 'admissions', icon: 'fa-file-signature', label: 'Admissions' },
        { view: 'communications', icon: 'fa-comments', label: 'Communications' },
        { view: 'students', icon: 'fa-user-graduate', label: 'Students' },
        { divider: true },
        { action: 'change-password', icon: 'fa-key', label: 'Change Password' },
        { action: 'logout', icon: 'fa-right-from-bracket', label: 'Logout', danger: true }
    ],
    ROLE_FACULTY: [
        { view: 'dashboard-teacher', icon: 'fa-chalkboard-user', label: 'Teacher Dashboard' },
        { view: 'roster-grid', icon: 'fa-users', label: 'Student Roster' },
        { view: 'attendance-overview', icon: 'fa-clipboard-user', label: 'Take Attendance' },
        { view: 'gradebook', icon: 'fa-table', label: 'Gradebook' },
        { view: 'assignments', icon: 'fa-paper-plane', label: 'Assignments' },
        { view: 'incident-logger', icon: 'fa-triangle-exclamation', label: 'Incidents' },
        { view: 'communications', icon: 'fa-comments', label: 'Messages' },
        { view: 'students', icon: 'fa-user-graduate', label: 'Students' },
        { divider: true },
        { action: 'change-password', icon: 'fa-key', label: 'Change Password' },
        { action: 'logout', icon: 'fa-right-from-bracket', label: 'Logout', danger: true }
    ],
    ROLE_STUDENT: [
        { view: 'dashboard-student', icon: 'fa-house', label: 'My Dashboard' },
        { view: 'report-cards', icon: 'fa-file-lines', label: 'Report Cards' },
        { view: 'attendance-calendar', icon: 'fa-calendar-days', label: 'My Attendance' },
        { view: 'financial-ledger', icon: 'fa-receipt', label: 'Invoices' },
        { view: 'billing-checkout', icon: 'fa-lock', label: 'Pay Fees' },
        { view: 'announcements', icon: 'fa-bullhorn', label: 'Announcements' },
        { view: 'communications', icon: 'fa-comments', label: 'Messages' },
        { divider: true },
        { action: 'change-password', icon: 'fa-key', label: 'Change Password' },
        { action: 'logout', icon: 'fa-right-from-bracket', label: 'Logout', danger: true }
    ]
};

const VIEW_META = {
    'dashboard-super': { title: 'System Dashboard', subtitle: 'Super Administrator control center' },
    'permission-matrix': { title: 'Permission Matrix', subtitle: 'Role-based access configuration' },
    'budget-overview': { title: 'Budget Overview', subtitle: 'Financial allocation and utilization' },
    'audit-log': { title: 'Audit Trail Log', subtitle: 'Immutable security event history' },
    'ip-whitelist': { title: 'IP Whitelisting', subtitle: 'Network access control rules' },
    'dashboard-staff': { title: 'Staff Dashboard', subtitle: 'Daily administrative operations' },
    'enrollment-wizard': { title: 'Enrollment Wizard', subtitle: 'Multi-step student registration' },
    'fee-terminal': { title: 'Fee Payment Terminal', subtitle: 'Secure payment processing' },
    'attendance-overview': { title: 'Attendance Overview', subtitle: 'Daily tracking with biometric/RFID' },
    'profile-editor': { title: 'Profile Editor', subtitle: 'Demographic and contact records' },
    'dashboard-teacher': { title: 'Teacher Dashboard', subtitle: 'Class overview and tasks' },
    'roster-grid': { title: 'Student Roster', subtitle: 'Assigned students grid' },
    'gradebook': { title: 'Digital Gradebook', subtitle: 'Marks entry spreadsheet' },
    'assignments': { title: 'Assignment Hub', subtitle: 'Create and publish assignments' },
    'incident-logger': { title: 'Incident Logger', subtitle: 'Behavioral incident records' },
    'dashboard-student': { title: 'My Dashboard', subtitle: 'Personal academic overview' },
    'report-cards': { title: 'Report Cards', subtitle: 'Academic performance summary' },
    'attendance-calendar': { title: 'Attendance Calendar', subtitle: 'Monthly attendance trends' },
    'financial-ledger': { title: 'Financial Ledger', subtitle: 'Invoices and payment history' },
    'billing-checkout': { title: 'Secure Checkout', subtitle: 'Pay outstanding fees' },
    'announcements': { title: 'Announcements', subtitle: 'School news and notices' },
    'admissions': { title: 'Admissions', subtitle: 'Registration pipeline' },
    'communications': { title: 'Communications', subtitle: 'Messaging and broadcasts' },
    'students': { title: 'Student Directory', subtitle: 'Manage registrations and records' },
    'user-management': { title: 'Manage Users', subtitle: 'Create and manage login accounts' }
};

let auth = {
    token: sessionStorage.getItem('basicAuth') || null,
    username: sessionStorage.getItem('username') || null,
    role: sessionStorage.getItem('role') || null,
    mfaVerified: sessionStorage.getItem('mfaVerified') === 'true',
    mustChangePassword: sessionStorage.getItem('mustChangePassword') === 'true'
};

let pendingAuth = { token: null, username: null, role: null, mustChangePassword: false };

let state = {
    students: [],
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    pageSize: 5,
    searchQuery: '',
    isEditing: false,
    currentView: 'students',
    wizardStep: 0,
    mobilePreview: false,
    forcedPasswordChange: false,
    attendanceRoster: []
};

const elements = {
    appShell: document.getElementById('app-shell'),
    loginOverlay: document.getElementById('login-overlay'),
    loginStepCredentials: document.getElementById('login-step-credentials'),
    loginStepMfa: document.getElementById('login-step-mfa'),
    loginForm: document.getElementById('login-form'),
    mfaForm: document.getElementById('mfa-form'),
    loginUsername: document.getElementById('login-username'),
    loginPassword: document.getElementById('login-password'),
    loginErrorMsg: document.getElementById('login-error-msg'),
    mfaErrorMsg: document.getElementById('mfa-error-msg'),
    btnMfaBack: document.getElementById('btn-mfa-back'),
    navLinks: document.getElementById('nav-links'),
    mobileBottomNav: document.getElementById('mobile-bottom-nav'),
    pageTitle: document.getElementById('page-title'),
    pageSubtitle: document.getElementById('page-subtitle'),
    displayUsername: document.getElementById('display-username'),
    displayRole: document.getElementById('display-role'),
    displayAvatar: document.getElementById('display-avatar'),
    viewFrame: document.getElementById('view-frame'),
    btnViewToggle: document.getElementById('btn-view-toggle'),
    btnMobileMenu: document.getElementById('btn-mobile-menu'),
    sidebar: document.getElementById('sidebar'),
    toastContainer: document.getElementById('toast-container'),
    tableBody: document.getElementById('students-table-body'),
    loadingSpinner: document.getElementById('loading-spinner'),
    emptyState: document.getElementById('empty-state'),
    searchInput: document.getElementById('search-input'),
    btnOpenAddModal: document.getElementById('btn-open-add-modal'),
    studentModal: document.getElementById('student-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    studentForm: document.getElementById('student-form'),
    modalTitle: document.getElementById('modal-title'),
    paginationInfo: document.getElementById('pagination-info'),
    paginationControls: document.getElementById('pagination-controls'),
    studentIdInput: document.getElementById('student-id'),
    studentNameInput: document.getElementById('student-name'),
    studentEmailInput: document.getElementById('student-email'),
    studentCourseInput: document.getElementById('student-course'),
    createLoginToggleGroup: document.getElementById('create-login-toggle-group'),
    studentCreateLoginCheckbox: document.getElementById('student-create-login'),
    studentLoginFields: document.getElementById('student-login-fields'),
    studentUsernameInput: document.getElementById('student-username'),
    studentPasswordInput: document.getElementById('student-password'),
    statTotalStudents: document.getElementById('stat-total-students'),
    statActiveCourses: document.getElementById('stat-active-courses'),

    // Password modal
    passwordModal: document.getElementById('password-modal'),
    passwordModalTitle: document.getElementById('password-modal-title'),
    passwordModalDesc: document.getElementById('password-modal-desc'),
    passwordForm: document.getElementById('password-form'),
    currentPasswordInput: document.getElementById('current-password'),
    newPasswordInput: document.getElementById('new-password'),
    confirmPasswordInput: document.getElementById('confirm-password'),
    passwordErrorMsg: document.getElementById('password-error-msg'),
    btnClosePasswordModal: document.getElementById('btn-close-password-modal'),
    btnCancelPasswordModal: document.getElementById('btn-cancel-password-modal'),

    // User management
    createUserForm: document.getElementById('create-user-form'),
    newUserFullname: document.getElementById('new-user-fullname'),
    newUserUsername: document.getElementById('new-user-username'),
    newUserPassword: document.getElementById('new-user-password'),
    newUserEmail: document.getElementById('new-user-email'),
    newUserRole: document.getElementById('new-user-role'),
    newUserCourse: document.getElementById('new-user-course'),
    newUserCourseGroup: document.getElementById('new-user-course-group'),
    tempPasswordBox: document.getElementById('temp-password-box'),
    usersTableBody: document.querySelector('#users-table tbody'),

    // Attendance
    attendanceCourseInput: document.getElementById('attendance-course-input'),
    attendanceDateInput: document.getElementById('attendance-date-input'),
    btnLoadRoster: document.getElementById('btn-load-roster'),
    btnSaveAttendance: document.getElementById('btn-save-attendance')
};

document.addEventListener('DOMContentLoaded', () => {
    registerEventListeners();
    setupOtpInputs();
    checkAuthAndInit();
});

async function secureFetch(url, options = {}) {
    options.headers = options.headers || {};
    if (auth.token) options.headers['Authorization'] = `Basic ${auth.token}`;
    const response = await fetch(url, options);
    if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        throw new Error('Unauthorized access');
    }
    return response;
}

function handleUnauthorized() {
    sessionStorage.clear();
    auth = { token: null, username: null, role: null, mfaVerified: false };
    pendingAuth = { token: null, username: null, role: null };
    elements.appShell.style.display = 'none';
    elements.loginOverlay.style.display = 'flex';
    elements.loginStepCredentials.style.display = 'flex';
    elements.loginStepMfa.style.display = 'none';
    showToast('Session expired or access denied.', 'error');
}

async function checkAuthAndInit() {
    if (auth.token && auth.mfaVerified) {
        try {
            const response = await secureFetch(`${AUTH_BASE}/me`);
            if (response.ok) {
                const userData = await response.json();
                auth.role = userData.roles[0];
                auth.username = userData.username;
                auth.mustChangePassword = !!userData.mustChangePassword;
                sessionStorage.setItem('role', auth.role);
                sessionStorage.setItem('username', auth.username);
                showApp();
            } else handleUnauthorized();
        } catch { handleUnauthorized(); }
    } else {
        elements.loginOverlay.style.display = 'flex';
    }
}

function showApp() {
    elements.loginOverlay.style.display = 'none';
    elements.appShell.style.display = 'flex';
    buildNavigation();
    const defaultView = ROLE_NAV[auth.role]?.[0]?.view || 'students';
    navigateTo(defaultView);
    adaptUIToRole();
    renderAllMockViews();
    if (auth.mustChangePassword) {
        openPasswordModal(true);
    }
}

function buildNavigation() {
    const items = ROLE_NAV[auth.role] || ROLE_NAV.ROLE_STUDENT;
    elements.navLinks.innerHTML = '';
    elements.mobileBottomNav.innerHTML = '';

    items.forEach((item, idx) => {
        if (item.divider) {
            const div = document.createElement('div');
            div.className = 'nav-divider';
            elements.navLinks.appendChild(div);
            return;
        }
        const link = document.createElement('a');
        link.href = '#';
        link.className = 'nav-item';
        link.dataset.view = item.view || '';
        link.dataset.action = item.action || '';
        link.innerHTML = `<i class="fa-solid ${item.icon}"></i> <span>${item.label}</span>`;
        if (item.danger) link.classList.add('nav-danger');
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (item.action === 'logout') logout();
            else if (item.action === 'change-password') openPasswordModal(false);
            else if (item.view) navigateTo(item.view);
            closeMobileMenu();
        });
        elements.navLinks.appendChild(link);

        if (!item.divider && !item.danger && idx < 5) {
            const mob = link.cloneNode(true);
            elements.mobileBottomNav.appendChild(mob);
        }
    });

    elements.mobileBottomNav.querySelectorAll('.nav-item').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const view = el.dataset.view;
            if (view) navigateTo(view);
        });
    });
}

function navigateTo(viewId) {
    state.currentView = viewId;
    document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`view-${viewId}`);
    if (panel) panel.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => {
        n.classList.toggle('active', n.dataset.view === viewId);
    });

    const meta = VIEW_META[viewId] || { title: viewId, subtitle: '' };
    elements.pageTitle.textContent = meta.title;
    elements.pageSubtitle.textContent = meta.subtitle;

    if (viewId === 'students') {
        fetchStudents();
        updateDashboardStats();
    }
    if (viewId === 'user-management') {
        loadUsersTable();
    }
    if (viewId === 'attendance-overview') {
        loadAttendanceRoster();
    }
    if (viewId === 'attendance-calendar') {
        loadMyAttendance();
    }
}

function adaptUIToRole() {
    elements.displayUsername.textContent = auth.username;
    elements.displayAvatar.textContent = auth.username.charAt(0).toUpperCase();
    const roleName = auth.role.replace('ROLE_', '').replace('_', ' ');
    elements.displayRole.textContent = roleName;
    elements.displayRole.className = `role-badge role-${auth.role.replace('ROLE_', '').toLowerCase()}`;

    const canEdit = auth.role === 'ROLE_ADMIN' || auth.role === 'ROLE_FACULTY' || auth.role === 'ROLE_SUPER_ADMIN';
    if (elements.btnOpenAddModal) {
        elements.btnOpenAddModal.style.display = canEdit ? 'inline-flex' : 'none';
    }
}

function registerEventListeners() {
    elements.loginForm.addEventListener('submit', handleLoginStep1);
    elements.mfaForm.addEventListener('submit', handleMfaSubmit);
    elements.btnMfaBack.addEventListener('click', () => {
        elements.loginStepMfa.style.display = 'none';
        elements.loginStepCredentials.style.display = 'flex';
        clearOtpInputs();
    });

    elements.btnViewToggle?.addEventListener('click', () => {
        state.mobilePreview = !state.mobilePreview;
        document.body.classList.toggle('mobile-preview', state.mobilePreview);
        elements.btnViewToggle.querySelector('i').className = state.mobilePreview
            ? 'fa-solid fa-desktop' : 'fa-solid fa-mobile-screen-button';
        showToast(state.mobilePreview ? 'Mobile preview mode enabled' : 'Desktop view restored', 'info');
    });

    elements.btnMobileMenu?.addEventListener('click', () => {
        const open = elements.sidebar.classList.toggle('open');
        elements.btnMobileMenu.setAttribute('aria-expanded', open);
    });

    let searchTimeout;
    elements.searchInput?.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        state.searchQuery = e.target.value.trim();
        searchTimeout = setTimeout(() => { state.currentPage = 0; fetchStudents(); }, 300);
    });

    elements.btnOpenAddModal?.addEventListener('click', () => openModal(false));
    elements.btnCloseModal?.addEventListener('click', closeModal);
    elements.btnCancelModal?.addEventListener('click', closeModal);
    elements.studentForm?.addEventListener('submit', handleFormSubmit);
    elements.studentModal?.addEventListener('click', (e) => { if (e.target === elements.studentModal) closeModal(); });

    document.getElementById('audit-search')?.addEventListener('input', (e) => renderAuditLog(e.target.value));
    document.getElementById('btn-download-report')?.addEventListener('click', () => showToast('Report card PDF generated — download started.', 'success'));
    document.getElementById('checkout-form')?.addEventListener('submit', (e) => { e.preventDefault(); showToast('Payment processed successfully!', 'success'); });
    document.getElementById('fee-terminal-form')?.addEventListener('submit', (e) => { e.preventDefault(); showToast('Fee payment recorded.', 'success'); });
    document.getElementById('profile-editor-form')?.addEventListener('submit', (e) => { e.preventDefault(); showToast('Profile updated.', 'success'); });
    document.getElementById('incident-form')?.addEventListener('submit', handleIncidentSubmit);
    document.getElementById('btn-new-assignment')?.addEventListener('click', handleNewAssignment);

    elements.passwordForm?.addEventListener('submit', handlePasswordSubmit);
    elements.btnClosePasswordModal?.addEventListener('click', closePasswordModal);
    elements.btnCancelPasswordModal?.addEventListener('click', closePasswordModal);
    elements.passwordModal?.addEventListener('click', (e) => { if (e.target === elements.passwordModal) closePasswordModal(); });

    elements.createUserForm?.addEventListener('submit', handleCreateUserSubmit);
    elements.newUserRole?.addEventListener('change', () => {
        elements.newUserCourseGroup.style.display = elements.newUserRole.value === 'STUDENT' ? '' : 'none';
    });
    elements.newUserFullname?.addEventListener('input', () => {
        if (!elements.newUserUsername.dataset.userEdited) {
            elements.newUserUsername.value = slugifyUsername(elements.newUserFullname.value);
        }
    });
    elements.newUserUsername?.addEventListener('input', () => {
        elements.newUserUsername.dataset.userEdited = 'true';
    });

    elements.btnLoadRoster?.addEventListener('click', loadAttendanceRoster);
    elements.attendanceDateInput?.addEventListener('change', loadAttendanceRoster);
    elements.btnSaveAttendance?.addEventListener('click', saveAttendance);
    document.getElementById('attendance-table')?.addEventListener('change', (e) => {
        if (e.target.classList.contains('att-mark-select')) updateAttendancePills();
    });

    elements.studentCreateLoginCheckbox?.addEventListener('change', () => {
        elements.studentLoginFields.style.display = elements.studentCreateLoginCheckbox.checked ? '' : 'none';
    });
    elements.studentNameInput?.addEventListener('input', () => {
        if (!state.isEditing && !elements.studentUsernameInput.dataset.userEdited) {
            elements.studentUsernameInput.value = slugifyUsername(elements.studentNameInput.value);
        }
    });
    elements.studentUsernameInput?.addEventListener('input', () => {
        elements.studentUsernameInput.dataset.userEdited = 'true';
    });

    document.querySelectorAll('.pay-method').forEach(label => {
        label.addEventListener('click', () => {
            document.querySelectorAll('.pay-method').forEach(l => l.classList.remove('active'));
            label.classList.add('active');
        });
    });

    document.querySelectorAll('.quick-action-card').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });
    document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });

    initWizard();
    initCommsTabs();
}

function setupOtpInputs() {
    const digits = document.querySelectorAll('.otp-digit');
    digits.forEach((input, i) => {
        input.addEventListener('input', () => {
            input.value = input.value.replace(/\D/g, '').slice(0, 1);
            if (input.value && i < digits.length - 1) digits[i + 1].focus();
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && i > 0) digits[i - 1].focus();
        });
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const paste = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
            paste.split('').forEach((c, j) => { if (digits[j]) digits[j].value = c; });
            if (paste.length === 6) digits[5].focus();
        });
    });
}

function getOtpValue() {
    return Array.from(document.querySelectorAll('.otp-digit')).map(i => i.value).join('');
}

function clearOtpInputs() {
    document.querySelectorAll('.otp-digit').forEach(i => { i.value = ''; });
}

async function handleLoginStep1(e) {
    e.preventDefault();
    elements.loginErrorMsg.style.display = 'none';
    const username = elements.loginUsername.value.trim();
    const password = elements.loginPassword.value.trim();
    if (!username || !password) {
        elements.loginErrorMsg.textContent = 'Please enter both username and password.';
        elements.loginErrorMsg.style.display = 'block';
        return;
    }
    const basicToken = btoa(`${username}:${password}`);
    try {
        const response = await fetch(`${AUTH_BASE}/me`, { headers: { Authorization: `Basic ${basicToken}` } });
        if (!response.ok) throw new Error('Invalid credentials');
        const userData = await response.json();
        pendingAuth = { token: basicToken, username: userData.username, role: userData.roles[0], mustChangePassword: !!userData.mustChangePassword };
        elements.loginStepCredentials.style.display = 'none';
        elements.loginStepMfa.style.display = 'flex';
        clearOtpInputs();
        document.querySelector('.otp-digit')?.focus();
    } catch {
        elements.loginErrorMsg.textContent = 'Invalid credentials. Please try again.';
        elements.loginErrorMsg.style.display = 'block';
    }
}

function handleMfaSubmit(e) {
    e.preventDefault();
    elements.mfaErrorMsg.style.display = 'none';
    const code = getOtpValue();
    if (code !== MFA_DEMO_CODE) {
        elements.mfaErrorMsg.style.display = 'block';
        return;
    }
    auth = { ...pendingAuth, mfaVerified: true };
    sessionStorage.setItem('basicAuth', auth.token);
    sessionStorage.setItem('username', auth.username);
    sessionStorage.setItem('role', auth.role);
    sessionStorage.setItem('mfaVerified', 'true');
    sessionStorage.setItem('mustChangePassword', auth.mustChangePassword ? 'true' : 'false');
    showToast(`Welcome back, ${auth.username}!`, 'success');
    showApp();
}

function logout() {
    sessionStorage.clear();
    auth = { token: null, username: null, role: null, mfaVerified: false, mustChangePassword: false };
    elements.loginForm.reset();
    clearOtpInputs();
    elements.appShell.style.display = 'none';
    elements.loginOverlay.style.display = 'flex';
    elements.loginStepCredentials.style.display = 'flex';
    elements.loginStepMfa.style.display = 'none';
    showToast('Logged out successfully.', 'info');
}

// ===================== PASSWORD CHANGE =====================

function openPasswordModal(forced) {
    state.forcedPasswordChange = forced;
    elements.passwordForm.reset();
    elements.passwordErrorMsg.style.display = 'none';
    if (forced) {
        elements.passwordModalTitle.textContent = 'Set a New Password';
        elements.passwordModalDesc.textContent = 'This account was just created (or has a temporary password). You must set a new password before continuing.';
        elements.btnClosePasswordModal.style.display = 'none';
        elements.btnCancelPasswordModal.style.display = 'none';
    } else {
        elements.passwordModalTitle.textContent = 'Change Password';
        elements.passwordModalDesc.textContent = 'Update your account password.';
        elements.btnClosePasswordModal.style.display = '';
        elements.btnCancelPasswordModal.style.display = '';
    }
    elements.passwordModal.style.display = 'flex';
}

function closePasswordModal() {
    if (state.forcedPasswordChange) return; // can't dismiss a forced change
    elements.passwordModal.style.display = 'none';
}

async function handlePasswordSubmit(e) {
    e.preventDefault();
    elements.passwordErrorMsg.style.display = 'none';
    const currentPassword = elements.currentPasswordInput.value;
    const newPassword = elements.newPasswordInput.value;
    const confirmPassword = elements.confirmPasswordInput.value;

    if (newPassword.length < 6) {
        elements.passwordErrorMsg.textContent = 'New password must be at least 6 characters.';
        elements.passwordErrorMsg.style.display = 'block';
        return;
    }
    if (newPassword !== confirmPassword) {
        elements.passwordErrorMsg.textContent = 'Passwords do not match.';
        elements.passwordErrorMsg.style.display = 'block';
        return;
    }

    try {
        const response = await secureFetch(`${AUTH_BASE}/change-password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Could not update password.');

        // Update the stored Basic Auth token so the new password keeps the session working.
        auth.token = btoa(`${auth.username}:${newPassword}`);
        auth.mustChangePassword = false;
        sessionStorage.setItem('basicAuth', auth.token);
        sessionStorage.setItem('mustChangePassword', 'false');

        state.forcedPasswordChange = false;
        elements.passwordModal.style.display = 'none';
        showToast('Password updated successfully.', 'success');
    } catch (error) {
        elements.passwordErrorMsg.textContent = error.message || 'Could not update password.';
        elements.passwordErrorMsg.style.display = 'block';
    }
}

// ===================== USER MANAGEMENT =====================

async function loadUsersTable() {
    if (!elements.usersTableBody) return;
    try {
        const response = await secureFetch(USERS_BASE);
        const users = await response.json();
        elements.usersTableBody.innerHTML = users.map(u => `
            <tr>
                <td style="font-weight:500">${escapeHtml(u.username)}</td>
                <td>${escapeHtml(u.fullName || '')}</td>
                <td><span class="role-tag">${escapeHtml(u.role.replace('_', ' ').toLowerCase())}</span></td>
                <td>${u.mustChangePassword ? '<span class="status-badge status-late">Temp password</span>' : '<span class="status-badge status-active">Active</span>'}</td>
                <td>${u.username === auth.username ? '' : `<button class="btn-icon delete" title="Delete account" onclick="deleteUserAccount(${u.id})"><i class="fa-solid fa-trash"></i></button>`}</td>
            </tr>`).join('');
    } catch (error) {
        if (auth.token) showToast('Could not load user accounts.', 'error');
    }
}

async function handleCreateUserSubmit(e) {
    e.preventDefault();
    const payload = {
        fullName: elements.newUserFullname.value.trim(),
        username: elements.newUserUsername.value.trim(),
        email: elements.newUserEmail.value.trim(),
        role: elements.newUserRole.value,
        course: elements.newUserCourse.value.trim(),
        password: elements.newUserPassword.value
    };
    if (!payload.fullName || !payload.username) {
        showToast('Full name and username are required.', 'error');
        return;
    }
    if (!payload.password || payload.password.length < 6) {
        showToast('Set a password of at least 6 characters.', 'error');
        return;
    }
    try {
        const response = await secureFetch(USERS_BASE, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Could not create account.');

        elements.tempPasswordBox.style.display = 'block';
        elements.tempPasswordBox.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--success);"></i>
            Account <strong>${escapeHtml(result.username)}</strong> created with the password you set.
            <br><small style="color:var(--text-muted);">Share <code>${escapeHtml(result.username)}</code> and that password with them directly — they'll be asked to change it on first login.</small>`;
        elements.createUserForm.reset();
        delete elements.newUserUsername.dataset.userEdited;
        showToast('Account created successfully.', 'success');
        loadUsersTable();
        if (payload.role === 'STUDENT') { fetchStudents(); updateDashboardStats(); }
    } catch (error) {
        showToast(error.message || 'Failed to create account.', 'error');
    }
}

window.deleteUserAccount = async function (id) {
    if (!confirm('Permanently delete this account?')) return;
    try {
        await secureFetch(`${USERS_BASE}/${id}`, { method: 'DELETE' });
        showToast('Account deleted.', 'success');
        loadUsersTable();
    } catch {
        showToast('Error deleting account.', 'error');
    }
};

function closeMobileMenu() {
    elements.sidebar?.classList.remove('open');
    elements.btnMobileMenu?.setAttribute('aria-expanded', 'false');
}

function renderAllMockViews() {
    renderPermissionMatrix();
    renderBudgetOverview();
    renderAuditLog('');
    renderIpWhitelist();
    renderSuperDashboard();
    renderRoster();
    renderGradebook();
    renderAssignments();
    renderIncidents();
    renderReportCard();
    renderInvoices();
    renderAnnouncements();
    renderInbox();
    renderChat();
    renderSeatMap();
    renderFeeTerminal();
    renderStudentDashboard();
    renderCheckout();
    initWizardProgress();
}

function permCell(val) {
    if (val === true) return '<span class="perm-yes"><i class="fa-solid fa-check"></i> Full</span>';
    if (val === false) return '<span class="perm-no"><i class="fa-solid fa-xmark"></i></span>';
    return `<span class="perm-partial">${escapeHtml(String(val))}</span>`;
}

function renderPermissionMatrix() {
    const tbody = document.querySelector('#permission-matrix-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.permissions.map(p => `
        <tr><td>${escapeHtml(p.module)}</td><td>${permCell(p.superAdmin)}</td><td>${permCell(p.admin)}</td><td>${permCell(p.faculty)}</td><td>${permCell(p.student)}</td></tr>
    `).join('');
}

function renderBudgetOverview() {
    const pct = Math.round((MOCK.budget.collected / MOCK.budget.total) * 100);
    const el = document.getElementById('super-budget-pct');
    if (el) el.textContent = `${pct}%`;
    const stats = document.getElementById('budget-stats');
    if (!stats) return;
    stats.innerHTML = `
        <div class="stat-card"><div class="stat-icon bg-purple"><i class="fa-solid fa-wallet"></i></div><div class="stat-info"><h3>Total Budget</h3><p class="stat-value">₹${(MOCK.budget.total/100000).toFixed(1)}L</p></div></div>
        <div class="stat-card"><div class="stat-icon bg-green"><i class="fa-solid fa-hand-holding-dollar"></i></div><div class="stat-info"><h3>Collected</h3><p class="stat-value text-green">₹${(MOCK.budget.collected/100000).toFixed(1)}L</p></div></div>
        <div class="stat-card"><div class="stat-icon bg-orange"><i class="fa-solid fa-hourglass-half"></i></div><div class="stat-info"><h3>Pending</h3><p class="stat-value">₹${(MOCK.budget.pending/100000).toFixed(1)}L</p></div></div>`;
    const bars = document.getElementById('budget-bars');
    if (bars) bars.innerHTML = MOCK.budget.categories.map(c => {
        const pctBar = Math.round((c.spent / c.allocated) * 100);
        return `<div class="budget-bar-item"><div class="budget-bar-label"><span>${escapeHtml(c.name)}</span><span>${pctBar}%</span></div><div class="budget-bar-track"><div class="budget-bar-fill" style="width:${pctBar}%"></div></div></div>`;
    }).join('');
}

function renderAuditLog(filter) {
    const tbody = document.querySelector('#audit-log-table tbody');
    if (!tbody) return;
    const q = filter.toLowerCase();
    const rows = MOCK.auditLogs.filter(l => !q || l.user.includes(q) || l.action.toLowerCase().includes(q));
    tbody.innerHTML = rows.map(l => `
        <tr><td><strong>${escapeHtml(l.user)}</strong></td><td><code>${escapeHtml(l.timestamp)}</code></td><td><code>${escapeHtml(l.ip)}</code></td><td>${escapeHtml(l.action)}</td></tr>
    `).join('');
}

function renderIpWhitelist() {
    const tbody = document.querySelector('#ip-whitelist-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.ipWhitelist.map(r => `
        <tr><td>${escapeHtml(r.label)}</td><td><code>${escapeHtml(r.cidr)}</code></td>
        <td><span class="status-badge ${r.enabled ? 'status-active' : 'status-inactive'}">${r.enabled ? 'Active' : 'Disabled'}</span></td>
        <td><button class="btn-icon edit" title="Edit"><i class="fa-solid fa-pen"></i></button></td></tr>
    `).join('');
}

function renderSuperDashboard() {
    const el = document.getElementById('super-recent-audit');
    if (!el) return;
    el.innerHTML = MOCK.auditLogs.slice(0, 4).map(l => `
        <div class="mini-log-row"><span class="mini-log-user">${escapeHtml(l.user)}</span><span class="mini-log-action">${escapeHtml(l.action)}</span><span class="mini-log-time">${escapeHtml(l.timestamp.split(' ')[1])}</span></div>
    `).join('');
}

async function loadAttendanceRoster() {
    const tbody = document.querySelector('#attendance-table tbody');
    if (!tbody) return;
    const course = elements.attendanceCourseInput?.value.trim() || '';
    const date = elements.attendanceDateInput?.value || new Date().toISOString().slice(0, 10);
    if (elements.attendanceDateInput && !elements.attendanceDateInput.value) elements.attendanceDateInput.value = date;

    try {
        const response = await secureFetch(`${ATTENDANCE_BASE}/class?course=${encodeURIComponent(course)}&date=${date}`);
        const roster = await response.json();
        state.attendanceRoster = roster;
        if (roster.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--text-muted);">No students found${course ? ` for "${escapeHtml(course)}"` : ''}.</td></tr>`;
            updateAttendancePills(roster);
            return;
        }
        tbody.innerHTML = roster.map(r => `
            <tr data-student-id="${r.studentId}">
                <td>${escapeHtml(r.name)}</td>
                <td><span class="course-tag">${escapeHtml(r.course)}</span></td>
                <td>
                    <select class="att-mark-select">
                        <option value="PRESENT" ${r.status === 'PRESENT' ? 'selected' : ''}>Present</option>
                        <option value="ABSENT" ${r.status === 'ABSENT' ? 'selected' : ''}>Absent</option>
                        <option value="LATE" ${r.status === 'LATE' ? 'selected' : ''}>Late</option>
                    </select>
                </td>
            </tr>`).join('');
        updateAttendancePills(roster);
    } catch (error) {
        if (auth.token) showToast('Could not load the class roster.', 'error');
    }
}

function updateAttendancePills(roster) {
    const selects = document.querySelectorAll('#attendance-table .att-mark-select');
    let present = 0, absent = 0, late = 0;
    selects.forEach(sel => {
        if (sel.value === 'PRESENT') present++;
        else if (sel.value === 'ABSENT') absent++;
        else if (sel.value === 'LATE') late++;
    });
    if (document.getElementById('att-present')) document.getElementById('att-present').textContent = present;
    if (document.getElementById('att-absent')) document.getElementById('att-absent').textContent = absent;
    if (document.getElementById('att-late')) document.getElementById('att-late').textContent = late;
}

async function saveAttendance() {
    const rows = document.querySelectorAll('#attendance-table tr[data-student-id]');
    if (rows.length === 0) { showToast('No roster loaded to save.', 'error'); return; }
    const date = elements.attendanceDateInput?.value || new Date().toISOString().slice(0, 10);
    const entries = Array.from(rows).map(row => ({
        studentId: Number(row.dataset.studentId),
        status: row.querySelector('.att-mark-select').value
    }));
    try {
        await secureFetch(`${ATTENDANCE_BASE}/mark-bulk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, entries })
        });
        showToast('Attendance saved.', 'success');
        loadAttendanceRoster();
    } catch (error) {
        showToast('Failed to save attendance.', 'error');
    }
}

async function loadMyAttendance() {
    const grid = document.getElementById('attendance-calendar-grid');
    if (!grid) return;
    try {
        const response = await secureFetch(`${ATTENDANCE_BASE}/me`);
        const records = await response.json();
        if (!records.length) {
            grid.innerHTML = `<p style="color:var(--text-muted);">No attendance records yet.</p>`;
            return;
        }
        grid.innerHTML = records.map(r => {
            const day = new Date(r.attendanceDate).getDate();
            const status = r.status.toLowerCase();
            return `<div class="cal-day status-${status}" title="${r.attendanceDate} — ${r.status}"><span class="cal-day-num">${day}</span></div>`;
        }).join('');
    } catch (error) {
        grid.innerHTML = `<p style="color:var(--text-muted);">Could not load attendance.</p>`;
    }
}

function renderRoster() {
    const tbody = document.querySelector('#roster-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.roster.map(s => `
        <tr><td>${escapeHtml(s.id)}</td><td style="font-weight:500">${escapeHtml(s.name)}</td><td>${escapeHtml(s.grade)}</td><td>${s.attendance}</td><td>${s.gpa}</td></tr>
    `).join('');
}

function renderGradebook() {
    const grid = document.getElementById('gradebook-grid');
    if (!grid) return;
    const { subjects, students } = MOCK.gradebook;
    let html = '<table class="gradebook-table"><thead><tr><th class="sticky-col">Student</th>';
    subjects.forEach(s => { html += `<th>${escapeHtml(s)}</th>`; });
    html += '<th>Avg</th></tr></thead><tbody>';
    students.forEach(st => {
        const avg = Math.round(st.marks.reduce((a, b) => a + b, 0) / st.marks.length);
        html += `<tr><td class="sticky-col">${escapeHtml(st.name)}</td>`;
        st.marks.forEach(m => { html += `<td><input type="number" class="grade-cell" value="${m}" min="0" max="100"></td>`; });
        html += `<td class="avg-cell">${avg}</td></tr>`;
    });
    html += '</tbody></table>';
    grid.innerHTML = html;
    const allAvgs = students.map(st => st.marks.reduce((a, b) => a + b, 0) / st.marks.length);
    const classGpa = (allAvgs.reduce((a, b) => a + b, 0) / allAvgs.length / 25).toFixed(2);
    document.getElementById('class-gpa').textContent = classGpa;
}

function renderAssignments() {
    const el = document.getElementById('assignment-cards');
    if (!el) return;
    el.innerHTML = MOCK.assignments.map(a => `
        <div class="assignment-card"><div class="assignment-card-head"><h4>${escapeHtml(a.title)}</h4><span class="status-badge ${a.status==='Published'?'status-active':'status-inactive'}">${a.status}</span></div>
        <p><i class="fa-solid fa-chalkboard"></i> ${escapeHtml(a.class)}</p><p><i class="fa-solid fa-calendar"></i> Due: ${a.due}</p></div>
    `).join('');
}

function renderIncidents() {
    const list = document.getElementById('incident-list');
    const select = document.getElementById('incident-student');
    if (select) select.innerHTML = MOCK.roster.map(s => `<option>${escapeHtml(s.name)}</option>`).join('');
    if (list) list.innerHTML = MOCK.incidents.map(i => `
        <div class="incident-row"><div><strong>${escapeHtml(i.student)}</strong> — ${escapeHtml(i.type)}<br><small>${i.date} · ${i.severity}</small></div><p>${escapeHtml(i.notes)}</p></div>
    `).join('');
}

function handleIncidentSubmit(e) {
    e.preventDefault();
    const student = document.getElementById('incident-student')?.value;
    const type = document.getElementById('incident-type')?.value;
    const severity = document.getElementById('incident-severity')?.value;
    const notesEl = document.getElementById('incident-notes');
    const notes = notesEl?.value.trim();

    if (!student) { showToast('Please select a student.', 'error'); return; }

    MOCK.incidents.unshift({
        student,
        type,
        severity,
        notes: notes || '(no notes provided)',
        date: new Date().toISOString().slice(0, 10)
    });

    renderIncidents();
    if (notesEl) notesEl.value = '';
    showToast('Incident logged.', 'success');
}

function handleNewAssignment() {
    const title = prompt('Assignment title (e.g. "Chapter 5 Quiz"):');
    if (!title || !title.trim()) return;
    const classGroup = prompt('Class / group (e.g. "10-A Math"):', '10-A Math') || 'Unassigned';
    const dueDate = prompt('Due date (YYYY-MM-DD):', new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
    const publish = confirm('Publish now? Click Cancel to save as a Draft.');

    MOCK.assignments.unshift({
        title: title.trim(),
        class: classGroup.trim(),
        due: dueDate || new Date().toISOString().slice(0, 10),
        status: publish ? 'Published' : 'Draft'
    });

    renderAssignments();
    showToast(publish ? 'Assignment published.' : 'Assignment saved as draft.', 'success');
}

function renderReportCard() {
    const rc = MOCK.reportCard;
    document.getElementById('report-term').textContent = rc.term;
    document.getElementById('report-gpa').textContent = rc.gpa;
    document.getElementById('student-gpa').textContent = rc.gpa;
    const tbody = document.querySelector('#report-card-table tbody');
    if (!tbody) return;
    tbody.innerHTML = rc.subjects.map(s => `
        <tr><td>${escapeHtml(s.name)}</td><td>${s.score}%</td><td><span class="grade-letter">${s.grade}</span></td><td>${escapeHtml(s.teacher)}</td></tr>
    `).join('');
}

function renderInvoices() {
    const tbody = document.querySelector('#invoice-table tbody');
    if (!tbody) return;
    tbody.innerHTML = MOCK.invoices.map(inv => `
        <tr><td>${escapeHtml(inv.id)}</td><td>${inv.date}</td><td>${escapeHtml(inv.desc)}</td><td>₹${inv.amount.toLocaleString()}</td>
        <td><span class="status-badge ${inv.status==='Paid'?'status-active':'status-late'}">${inv.status}</span></td>
        <td>${inv.status==='Paid'?'<button class="btn btn-secondary btn-sm"><i class="fa-solid fa-download"></i> Receipt</button>':'—'}</td></tr>
    `).join('');
}

function renderAnnouncements() {
    const feed = document.getElementById('announcement-feed');
    if (!feed) return;
    feed.innerHTML = MOCK.announcements.map(a => `
        <article class="announcement-card ${a.priority==='high'?'priority-high':''}"><div class="ann-meta"><span>${a.date}</span>${a.priority==='high'?'<span class="priority-tag">Important</span>':''}</div><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.body)}</p></article>
    `).join('');
}

function renderInbox() {
    const list = document.getElementById('inbox-list');
    if (!list) return;
    list.innerHTML = MOCK.messages.map(m => `
        <div class="inbox-item ${m.unread?'unread':''}" data-id="${m.id}"><div class="inbox-from">${escapeHtml(m.from)}</div><div class="inbox-preview">${escapeHtml(m.preview)}</div><div class="inbox-time">${m.time}</div></div>
    `).join('');
    list.querySelectorAll('.inbox-item').forEach(item => {
        item.addEventListener('click', () => {
            list.querySelectorAll('.inbox-item').forEach(i => i.classList.remove('selected'));
            item.classList.add('selected');
            document.getElementById('chat-with').textContent = MOCK.messages.find(m => m.id == item.dataset.id)?.from || '';
            renderChat();
        });
    });
}

function renderChat() {
    const el = document.getElementById('chat-messages');
    if (!el) return;
    el.innerHTML = MOCK.chatThread.map(m => `
        <div class="chat-bubble ${m.self?'self':'other'}"><span class="chat-sender">${escapeHtml(m.sender)}</span><p>${escapeHtml(m.text)}</p><span class="chat-time">${m.time}</span></div>
    `).join('');
    el.scrollTop = el.scrollHeight;
}

function renderSeatMap() {
    const el = document.getElementById('seat-map');
    if (!el) return;
    el.innerHTML = MOCK.seats.map(s => {
        const pct = Math.round((s.filled / s.total) * 100);
        const cls = pct >= 100 ? 'full' : pct >= 90 ? 'almost' : 'available';
        return `<div class="seat-section ${cls}"><h4>${escapeHtml(s.section)}</h4><div class="seat-bar"><div class="seat-fill" style="width:${pct}%"></div></div><p>${s.filled}/${s.total} seats · Waitlist: ${s.waitlist}</p></div>`;
    }).join('');
}

function renderFeeTerminal() {
    const sel = document.getElementById('fee-invoice-select');
    if (!sel) return;
    sel.innerHTML = MOCK.invoices.filter(i => i.status === 'Pending').map(i => `<option value="${i.amount}">${i.id} — ${i.desc} (₹${i.amount.toLocaleString()})</option>`).join('');
    if (sel.options.length) document.getElementById('fee-amount').value = sel.value;
    sel.addEventListener('change', () => { document.getElementById('fee-amount').value = sel.value; });
    const tx = document.getElementById('recent-transactions');
    if (tx) tx.innerHTML = MOCK.invoices.filter(i => i.status === 'Paid').map(i => `
        <div class="tx-row"><span>${i.id}</span><span>₹${i.amount.toLocaleString()}</span><span class="status-badge status-active">Paid</span></div>
    `).join('');
}

function renderStudentDashboard() {
    const pending = MOCK.invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
    const el = document.getElementById('student-pending');
    if (el) el.textContent = pending ? `₹${pending.toLocaleString()}` : '₹0';
    const nameEl = document.getElementById('student-dashboard-name');
    if (nameEl) nameEl.textContent = auth.username === 'student' ? 'Aarav Mehta' : auth.username;
}

function renderCheckout() {
    const pending = MOCK.invoices.filter(i => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
    document.getElementById('checkout-balance').textContent = `₹${pending.toLocaleString()}`;
    document.getElementById('checkout-total').textContent = `₹${pending.toLocaleString()}`;
}

function initWizardProgress() {
    const el = document.getElementById('wizard-progress');
    if (!el) return;
    el.innerHTML = MOCK.enrollmentSteps.map((s, i) => `
        <div class="wizard-step-indicator ${i===0?'active':''}" data-step="${i}"><span class="step-num">${i+1}</span><span class="step-label">${s}</span></div>
    `).join('');
}

function initWizard() {
    const prev = document.getElementById('wizard-prev');
    const next = document.getElementById('wizard-next');
    if (!prev || !next) return;
    prev.addEventListener('click', () => { if (state.wizardStep > 0) goWizardStep(state.wizardStep - 1); });
    next.addEventListener('click', () => {
        if (state.wizardStep < MOCK.enrollmentSteps.length - 1) goWizardStep(state.wizardStep + 1);
        else showToast('Enrollment application submitted!', 'success');
    });
}

function goWizardStep(step) {
    state.wizardStep = step;
    document.querySelectorAll('.wizard-step').forEach(s => {
        s.style.display = s.dataset.step == step ? 'block' : 'none';
    });
    document.querySelectorAll('.wizard-step-indicator').forEach((ind, i) => {
        ind.classList.toggle('active', i === step);
        ind.classList.toggle('done', i < step);
    });
    document.getElementById('wizard-prev').disabled = step === 0;
    document.getElementById('wizard-next').textContent = step === MOCK.enrollmentSteps.length - 1 ? 'Submit Application' : 'Next';
    if (step === 4) {
        document.getElementById('wizard-review-list').innerHTML = MOCK.enrollmentSteps.map(s => `<li><i class="fa-solid fa-check"></i> ${s} — Complete</li>`).join('');
    }
}

function initCommsTabs() {
    document.querySelectorAll('.comms-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.comms-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.comms-panel').forEach(p => p.style.display = 'none');
            document.getElementById(`comms-${tab.dataset.comms}`).style.display = 'block';
        });
    });
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const iconClass = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-triangle-exclamation' : 'fa-info-circle';
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateY(10px)'; toast.style.transition = 'all 0.3s ease'; setTimeout(() => toast.remove(), 300); }, 4000);
}

async function fetchStudents() {
    if (!elements.tableBody) return;
    showLoading(true);
    try {
        let url = `${API_BASE}/page?page=${state.currentPage}&size=${state.pageSize}&sort=id,desc`;
        if (state.searchQuery) url = `${API_BASE}/search?name=${encodeURIComponent(state.searchQuery)}`;
        const response = await secureFetch(url);
        const data = await response.json();
        if (state.searchQuery) {
            state.students = data;
            state.totalElements = data.length;
            renderStudentsList(data, false);
        } else {
            state.students = data.content;
            state.totalPages = data.totalPages;
            state.totalElements = data.totalElements;
            renderStudentsList(data.content, true);
        }
    } catch (error) {
        if (auth.token) showToast('Error loading students list.', 'error');
    } finally { showLoading(false); }
}

async function updateDashboardStats() {
    try {
        const response = await secureFetch(API_BASE);
        const allStudents = await response.json();
        if (elements.statTotalStudents) elements.statTotalStudents.textContent = allStudents.length;
        const uniqueCourses = new Set(allStudents.map(s => s.course.trim().toLowerCase()).filter(c => c !== ''));
        if (elements.statActiveCourses) elements.statActiveCourses.textContent = uniqueCourses.size;
    } catch (error) { console.error('Failed to update stats', error); }
}

function renderStudentsList(students, isPaginated) {
    elements.tableBody.innerHTML = '';
    if (students.length === 0) {
        elements.emptyState.style.display = 'flex';
        elements.paginationInfo.textContent = 'Showing 0 students';
        elements.paginationControls.innerHTML = '';
        return;
    }
    elements.emptyState.style.display = 'none';
    const canEdit = auth.role === 'ROLE_ADMIN' || auth.role === 'ROLE_FACULTY' || auth.role === 'ROLE_SUPER_ADMIN';
    const canDelete = auth.role === 'ROLE_ADMIN' || auth.role === 'ROLE_SUPER_ADMIN';

    students.forEach(student => {
        const tr = document.createElement('tr');
        let actionButtons = '';
        if (canEdit) actionButtons += `<button class="btn-icon edit" onclick="editStudent(${student.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>`;
        if (canDelete) actionButtons += `<button class="btn-icon delete" onclick="deleteStudent(${student.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>`;
        const actionsTd = auth.role === 'ROLE_STUDENT'
            ? `<td style="color:var(--text-muted);font-size:0.8rem;font-style:italic">View Only</td>`
            : `<td class="actions-cell">${actionButtons}</td>`;
        tr.innerHTML = `<td>#${student.id}</td><td style="font-weight:500">${escapeHtml(student.name)}</td><td>${escapeHtml(student.email)}</td>
            <td><span class="course-tag">${escapeHtml(student.course)}</span></td>${actionsTd}`;
        elements.tableBody.appendChild(tr);
    });

    const actionsHeader = document.querySelector('#students-table th:last-child');
    if (actionsHeader) actionsHeader.textContent = auth.role === 'ROLE_STUDENT' ? 'Access' : 'Actions';

    if (isPaginated) {
        const start = state.currentPage * state.pageSize + 1;
        const end = Math.min(start + students.length - 1, state.totalElements);
        elements.paginationInfo.textContent = `Showing ${start}-${end} of ${state.totalElements} students`;
        renderPaginationControls();
    } else {
        elements.paginationInfo.textContent = `Found ${students.length} matching students`;
        elements.paginationControls.innerHTML = '';
    }
}

function renderPaginationControls() {
    elements.paginationControls.innerHTML = '';
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = state.currentPage === 0;
    prevBtn.addEventListener('click', () => { state.currentPage--; fetchStudents(); });
    elements.paginationControls.appendChild(prevBtn);
    for (let i = 0; i < state.totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-btn ${i === state.currentPage ? 'active' : ''}`;
        pageBtn.textContent = i + 1;
        pageBtn.addEventListener('click', () => { state.currentPage = i; fetchStudents(); });
        elements.paginationControls.appendChild(pageBtn);
    }
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = state.currentPage >= state.totalPages - 1;
    nextBtn.addEventListener('click', () => { state.currentPage++; fetchStudents(); });
    elements.paginationControls.appendChild(nextBtn);
}

function showLoading(isLoading) { elements.loadingSpinner.style.display = isLoading ? 'flex' : 'none'; }

function openModal(isEditMode = false) {
    state.isEditing = isEditMode;
    clearErrors();
    elements.modalTitle.textContent = isEditMode ? 'Edit Student Details' : 'Add New Student';
    if (!isEditMode) { elements.studentForm.reset(); elements.studentIdInput.value = ''; }
    // Login creation only makes sense when adding a brand-new student, not editing an existing one.
    elements.createLoginToggleGroup.style.display = isEditMode ? 'none' : 'flex';
    elements.studentLoginFields.style.display = (!isEditMode && elements.studentCreateLoginCheckbox.checked) ? '' : 'none';
    if (!isEditMode) elements.studentCreateLoginCheckbox.checked = true;
    delete elements.studentUsernameInput.dataset.userEdited;
    elements.studentModal.style.display = 'flex';
}

function closeModal() { elements.studentModal.style.display = 'none'; }
function clearErrors() { document.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error')); }
function showFieldError(fieldId, msg) {
    const field = document.getElementById(fieldId);
    const group = field.closest('.form-group');
    group.classList.add('has-error');
    const err = group.querySelector('.error-text');
    if (err) err.textContent = msg;
}

function validateForm() {
    let valid = true;
    clearErrors();
    if (!elements.studentNameInput.value.trim()) { showFieldError('student-name', 'Name is required'); valid = false; }
    const email = elements.studentEmailInput.value.trim();
    if (!email) { showFieldError('student-email', 'Email is required'); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showFieldError('student-email', 'Valid email required'); valid = false; }
    if (!elements.studentCourseInput.value.trim()) { showFieldError('student-course', 'Course is required'); valid = false; }
    if (!state.isEditing && elements.studentCreateLoginCheckbox.checked) {
        if (!elements.studentUsernameInput.value.trim()) { showToast('Enter a username for login access, or uncheck "Also create login access".', 'error'); valid = false; }
        else if (!elements.studentPasswordInput.value || elements.studentPasswordInput.value.length < 6) {
            showToast('Set an initial password of at least 6 characters for login access.', 'error');
            valid = false;
        }
    }
    return valid;
}

async function handleFormSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    const id = elements.studentIdInput.value;
    const studentData = { name: elements.studentNameInput.value.trim(), email: elements.studentEmailInput.value.trim(), course: elements.studentCourseInput.value.trim() };
    const wantsLogin = !state.isEditing && elements.studentCreateLoginCheckbox.checked;
    try {
        const response = await secureFetch(state.isEditing ? `${API_BASE}/${id}` : API_BASE, {
            method: state.isEditing ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        const result = await response.json();
        if (!response.ok) {
            if (result.errors) Object.keys(result.errors).forEach(k => showFieldError(`student-${k}`, result.errors[k]));
            else throw new Error(result.message || 'Operation failed');
            return;
        }

        if (wantsLogin) {
            try {
                const userResponse = await secureFetch(USERS_BASE, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: elements.studentUsernameInput.value.trim(),
                        password: elements.studentPasswordInput.value,
                        fullName: studentData.name,
                        email: studentData.email,
                        role: 'STUDENT',
                        existingStudentId: result.id
                    })
                });
                const userResult = await userResponse.json();
                if (!userResponse.ok) {
                    showToast(`Student saved, but login creation failed: ${userResult.message || 'unknown error'}. Use Manage Users to add login access.`, 'error');
                } else {
                    showToast(`Student registered! Login: ${userResult.username} — hand them the password you set.`, 'success');
                }
            } catch {
                showToast('Student saved, but login creation failed. Use Manage Users to add login access.', 'error');
            }
        } else {
            showToast(state.isEditing ? 'Student updated!' : 'Student registered!', 'success');
        }

        closeModal();
        fetchStudents();
        updateDashboardStats();
    } catch (error) { showToast(error.message || 'Failed to save.', 'error'); }
}

window.editStudent = async function(id) {
    try {
        const response = await secureFetch(`${API_BASE}/${id}`);
        const student = await response.json();
        elements.studentIdInput.value = student.id;
        elements.studentNameInput.value = student.name;
        elements.studentEmailInput.value = student.email;
        elements.studentCourseInput.value = student.course;
        openModal(true);
    } catch { showToast('Error loading student.', 'error'); }
};

window.deleteStudent = async function(id) {
    if (!confirm('Permanently delete this student record?')) return;
    try {
        await secureFetch(`${API_BASE}/${id}`, { method: 'DELETE' });
        showToast('Student deleted.', 'success');
        fetchStudents();
        updateDashboardStats();
    } catch { showToast('Error deleting student.', 'error'); }
};

function slugifyUsername(fullName) {
    return fullName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .trim()
        .split(/\s+/)
        .join('.');
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}
