"use client";

import { useEffect } from "react";
import { BASE_PATH } from "@/lib/asset";

export function PwaRegistrar() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      return;
    }

    const swUrl = `${BASE_PATH}/sw.js`;
    const scope = `${BASE_PATH}/`;

    navigator.serviceWorker.register(swUrl, { scope }).catch(() => {
      // Ignore registration failures on unsupported contexts
    });
  }, []);

  return null;
}
