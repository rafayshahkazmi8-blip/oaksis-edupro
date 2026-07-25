"use client";

import React, { useEffect } from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.classList.add("auth-theme");
    return () => {
      document.body.classList.remove("auth-theme");
    };
  }, []);

  return <>{children}</>;
}
