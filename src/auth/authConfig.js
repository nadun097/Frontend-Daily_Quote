export const authConfig = {
  signInRedirectURL: process.env.REACT_APP_BASE_URL || "http://localhost:3000",
  signOutRedirectURL: process.env.REACT_APP_BASE_URL || "http://localhost:3000",
  clientID: process.env.REACT_APP_CLIENT_ID,
  baseUrl: process.env.REACT_APP_ASGARDEO_URL,
  scope: ["openid", "profile", "email"],
  resourceServerURLs: ["http://localhost:8080"],
  enablePKCE: true,
};
