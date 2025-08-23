* { box-sizing: border-box }
body {
  font-family: system-ui, sans-serif;
  background: linear-gradient(120deg, #36d1dc, #5b86e5);
  margin: 0;
  color: #111827;
}

/* ===== Auth ===== */
.auth-container {
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center; flex-direction: column;
  padding: 24px; text-align: center;
}
.auth-box {
  background: #fff; width: 100%; max-width: 360px;
  padding: 28px; border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0,0,0,.15);
}
.auth-box h2 { margin: 0 0 10px 0 }
.auth-box input {
  width: 100%; padding: 12px 14px; margin: 8px 0 12px;
  border: 1px solid #d1d5db; border-radius: 10px; outline: 0;
}
.auth-box button {
  width: 100%; padding: 12px 14px; border: 0; border-radius: 10px;
  background: #2563eb; color: #fff; font-weight: 600; cursor: pointer;
}
.auth-box button:hover { background: #1d4ed8 }
.auth-box p { margin-top: 12px; color: #374151 }
.auth-box a { color: #2563eb; text-decoration: none; font-weight: 600 }

/* ===== Dashboard ===== */
.dashboard {
  background: #fff; width: 96%; max-width: 1280px;
  margin: 24px auto; border-radius: 16px; padding: 20px;
  box-shadow: 0 16px 40px rgba(0,0,0,.15);
}
.top-bar {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 16px; align-items: center;
}
.options { display: flex; gap: 10px; flex-wrap: wrap }
.btn {
  padding: 10px 14px; border: 0; border-radius: 10px; color: #fff; font-weight: 700; cursor: pointer;
}
.btn-teach { background: #10b981 }
.btn-teach:hover { background: #059669 }
.btn-learn { background: #3b82f6 }
.btn-learn:hover { background: #2563eb }
.search-bar input {
  width: 260px; padding: 10px 12px; border: 1px solid #d1d5db; border-radius: 10px;
}
.account-info {
  justify-self: end; text-align: right;
  display: grid; grid-template-columns: auto 1fr; gap: 10px 14px; align-items: center;
}
.profile-logo {
  width: 50px; height: 50px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  color: #fff; font-weight: 800; font-size: 18px;
  box-shadow: 0 8px 20px rgba(0,0,0,.15);
}
.logout-btn {
  padding: 8px 12px; background: #ef4444; border: 0; color: #fff; border-radius: 8px; cursor: pointer;
  grid-column: 2 / 3; justify-self: end;
}
.logout-btn:hover { background: #dc2626 }

.profiles-section { margin-top: 18px }
.profiles-section h2 { margin: 0 0 12px 0 }

/* ===== Profiles Grid ===== */
#profiles-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}
.profile-card {
  background: #f9fafb; border: 1px solid #e5e7eb;
  border-radius: 14px; padding: 14px;
  display: grid; gap: 8px;
  transition: transform .1s ease, box-shadow .1s ease;
}
.profile-card:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,.08) }
.profile-head { display: flex; align-items: center; gap: 10px }
.profile-initial {
  width: 42px; height: 42px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center; color: #fff; font-weight: 800;
}
.profile-card h3 { margin: 0; font-size: 16px }
.profile-card p { margin: 0; color: #374151; font-size: 14px }
.profile-actions { display: flex; gap: 8px; margin-top: 8px }
.sm-btn { flex: 1; padding: 8px 10px; border: 0; border-radius: 10px; color: #fff; cursor: pointer; font-weight: 700; font-size: 13px }
.sm-btn.teach { background: #10b981 }
.sm-btn.learn { background: #3b82f6 }
.sm-btn.connect { background: #f59e0b }
.sm-btn.teach:hover { background: #059669 }
.sm-btn.learn:hover { background: #2563eb }
.sm-btn.connect:hover { background: #d97706 }

/* ===== Notifications ===== */
.notifications {
  margin-top: 20px;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #f9fafb;
  max-height: 150px;
  overflow-y: auto;
}
.notif-item {
  background: #fff; padding: 8px 10px; margin: 6px 0;
  border-radius: 8px; font-size: 14px;
  box-shadow: 0 2px 6px rgba(0,0,0,.05);
}

.muted { color: #6b7280 }
