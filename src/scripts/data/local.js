const loginSession = {
  key: "login_session",
  isLoggedIn: false,
};

function saveLoginSession(data) {
  localStorage.setItem(loginSession.key, JSON.stringify(data));
}

function getLoginSession() {
  return JSON.parse(localStorage.getItem(loginSession.key));
}

function removeLoginSession() {
  localStorage.removeItem(loginSession.key);
}

export { saveLoginSession, getLoginSession, removeLoginSession };
