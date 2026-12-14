/* Simple front-end login for the UI demo.
   Accounts are kept in the browser (localStorage) so the Login page can use
   the accounts created on the Users page. Each account is either an Admin or a User account; the Admin chooses which when adding it.
   Replace with PHP + MySQL later
   (store passwords with password_hash, never in plain text). */
(function () {
  var USERS_KEY = 'rice_users';
  var SESSION_KEY = 'rice_session';

  var SEED = [
    { username: 'admin',   password: 'admin123', fullName: 'System Admin', email: 'admin@rice.local', phone: '0000000000',    accountType: 'Admin', status: 'Active', lastLogin: '' },
    { username: 'msantos', password: 'staff123', fullName: 'Maria Santos', email: 'maria@rice.local', phone: '0917-555-1234', accountType: 'User', status: 'Active', lastLogin: '' },
    { username: 'jcruz',   password: 'staff123', fullName: 'Juan Cruz',    email: 'juan@rice.local',  phone: '0918-555-5678', accountType: 'User', status: 'Active', lastLogin: '' }
  ];

  function getUsers() {
    try {
      var raw = localStorage.getItem(USERS_KEY);
      if (raw) {
        return JSON.parse(raw).map(function (u) {
          if (!u.accountType) u.accountType = u.username.toLowerCase() === 'admin' ? 'Admin' : 'User';
          return u;
        });
      }
    } catch (e) {}
    saveUsers(SEED);
    return SEED.slice();
  }
  function saveUsers(list) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function currentUser() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
  }
  function formatNow() {
    return new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  }

  function login(username, password) {
    var users = getUsers();
    var u = users.filter(function (x) { return x.username.toLowerCase() === username.trim().toLowerCase(); })[0];
    if (!u || u.password !== password) return { ok: false, message: 'Wrong username or password.' };
    if (u.status !== 'Active') return { ok: false, message: 'This account is ' + u.status.toLowerCase() + '. Ask the Admin to make it Active.' };
    u.lastLogin = formatNow();
    saveUsers(users);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: u.username, fullName: u.fullName }));
    return { ok: true };
  }
  function isAdmin() {
    var me = currentUser();
    if (!me) return false;
    var u = getUsers().filter(function (x) { return x.username === me.username; })[0];
    return !!u && u.accountType === 'Admin';
  }
  function logout() { sessionStorage.removeItem(SESSION_KEY); }

  window.RiceAuth = { getUsers: getUsers, saveUsers: saveUsers, currentUser: currentUser, isAdmin: isAdmin, login: login, logout: logout };

  var onLoginPage = /login\.html$/.test(location.pathname);
  if (!onLoginPage && !currentUser()) { location.replace('login.html'); return; }

  if (/users\.html$/.test(location.pathname) && !isAdmin()) { location.replace('index.html'); return; }

  document.addEventListener('DOMContentLoaded', function () {
    if (onLoginPage) return;
    if (!isAdmin()) {
      var usersLink = document.querySelector('a[href="users.html"]');
      if (usersLink) usersLink.style.display = 'none';
    }
    var me = currentUser();
    var link = document.querySelector('a[href="login.html"]');
    if (link && me) {
      link.innerHTML = '<i class="bi bi-box-arrow-right"></i> Logout (' + me.fullName + ')';
      link.addEventListener('click', logout);
    }
  });
})();
