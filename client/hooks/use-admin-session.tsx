import { useEffect, useState } from "react";

const ADMIN_SESSION_KEY = "rshield_admin_session";
const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours

export function useAdminSession() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (Date.now() - data.createdAt < SESSION_DURATION) {
          setIsSessionActive(true);
        } else {
          sessionStorage.removeItem(ADMIN_SESSION_KEY);
        }
      } catch (e) {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    }
    setLoading(false);
  }, []);

  function startSession() {
    sessionStorage.setItem(
      ADMIN_SESSION_KEY,
      JSON.stringify({ createdAt: Date.now() }),
    );
    setIsSessionActive(true);
  }

  function endSession() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsSessionActive(false);
  }

  return {
    isSessionActive,
    startSession,
    endSession,
    loading,
  };
}
