// Simple authentication utilities. Replace with real auth later.

export function isAuthenticated(authState) {
  return !!authState?.user;
}

export function hasRole(authState, role) {
  return isAuthenticated(authState) && authState.user.roles.includes(role);
}

export function loginApi(userId, groupId) {
  // In real app, fetch from server
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(
    u =>
      u.userId.toLowerCase() === userId.toLowerCase() &&
      u.groupId === groupId
  );
  return user || null;
}

export function logoutApi() {
  // nothing to do for local mock
  return true;
}
