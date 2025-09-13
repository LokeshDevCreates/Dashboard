import { PublicClientApplication } from "@azure/msal-browser";

const msalConfig = {
  auth: {
    clientId: "ffd654c0-ee9f-4910-8204-c2befea74015", // Azure AD App Client ID
    authority: "https://login.microsoftonline.com/068df0cb-6a20-45db-a4cd-8180dbd98818",
    redirectUri: "http://localhost:5173", // adjust for production
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};
export const loginRequest = {
  scopes: ["openid", "profile", "email"], // Request ID token
};
export const msalInstance = new PublicClientApplication(msalConfig);
