"use client";
import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { COOKIE_CONSENT_EVENT } from "@/lib/consent";

export default function GoogleAnalyticsLoader({ gaId }: { gaId: string }) {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      setConsented(localStorage.getItem("cookie-consent") === "accepted");
    };

    checkConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, checkConsent);
    window.addEventListener("storage", checkConsent);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, checkConsent);
      window.removeEventListener("storage", checkConsent);
    };
  }, []);

  if (!consented) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
