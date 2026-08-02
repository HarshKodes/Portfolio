"use client";

import { useEffect } from "react";

export default function InitLogger() {
  useEffect(() => {
    console.log(
      "%c MAC_EDITION INITIALIZED ",
      "background: #000000; color: #adc6ff; font-weight: bold; padding: 4px; border: 1px solid #adc6ff; border-radius: 4px;"
    );
  }, []);

  return null;
}
