// src/auth/AuthMessageContext.js
import { createContext } from "react";

const AuthMessageContext = createContext({
  message: null,
  setMessage: () => {},
});

export default AuthMessageContext;
