"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const hideTimer = window.setTimeout(() => setHide(true), 1100);
    const removeTimer = window.setTimeout(() => setVisible(false), 1500);
    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={hide ? "brand-loader brand-loader-hide" : "brand-loader"} aria-label="Loading Shivam Online Hub">
      <div className="brand-loader-card"><img src="/logo2.png" alt="Shivam Online Hub official logo" /></div>
      <span className="brand-loader-line" />
      <p>SHIVAM ONLINE HUB</p>
    </div>
  );
}
