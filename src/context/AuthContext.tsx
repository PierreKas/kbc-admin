import React, { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./authContextObject";
import { login as loginRequest, fetchMe } from "../api/authApi";
import { getAuthToken, setAuthToken, setUnauthorizedHandler } from "../api/apiClient";

const USERNAME_STORAGE_KEY = "kbc-admin.username.v1";

function readSession(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeSession(key: string, value: string | null): void {
  try {
    if (value) sessionStorage.setItem(key, value);
    else sessionStorage.removeItem(key);
  } catch {
    // storage unavailable - ignore
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getAuthToken()));
  const [username, setUsername] = useState<string | null>(() => readSession(USERNAME_STORAGE_KEY));

  const logout = useCallback(() => {
    setAuthToken(null);
    writeSession(USERNAME_STORAGE_KEY, null);
    setIsAuthenticated(false);
    setUsername(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
  }, [logout]);

  // A token kept across a reload might have expired or been revoked - confirm
  // it before trusting it.
  useEffect(() => {
    if (!getAuthToken()) return;
    fetchMe()
      .then((me) => {
        writeSession(USERNAME_STORAGE_KEY, me.username);
        setUsername(me.username);
      })
      .catch(() => logout());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (usernameInput: string, password: string) => {
    const response = await loginRequest(usernameInput, password);
    setAuthToken(response.token);
    writeSession(USERNAME_STORAGE_KEY, response.username);
    setIsAuthenticated(true);
    setUsername(response.username);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
