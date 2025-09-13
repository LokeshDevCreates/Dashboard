// src/pages/Callback.jsx
import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {useAuth} from "../auth/useAuth";

const Callback = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    // read params once
    const access = params.get("access");
    const refresh = params.get("refresh");
    const username = params.get("username");
    const email = params.get("email");

    if (access && refresh) {
      // call stable login (memoized)
      login({
        access,
        refresh,
        user: { username, email },
      });

      // clear tokens from URL for cleanliness (optional)
      // replace state so params are removed
      navigate("/dashboard", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  return <p>Logging you in...</p>;
};

export default Callback;
