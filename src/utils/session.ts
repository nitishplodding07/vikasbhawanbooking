export const setSession = (accessToken: string) => {
  try {
    sessionStorage.setItem("accessToken", accessToken);
  } catch {
    console.warn("Session storage not available");
  }
};

export const getSession = () => {
  try {
    return sessionStorage.getItem("accessToken");
  } catch {
    return null;
  }
};

export const clearSession = () => {
  try {
    sessionStorage.removeItem("accessToken");
  } catch {
    console.warn("Session storage not available");
  }
};
