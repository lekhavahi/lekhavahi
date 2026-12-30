"use client";

import { useEffect } from "react";
import { ErrorScreen } from "./error-screen";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body>
        <ErrorScreen retry={retry} />
      </body>
    </html>
  );
}
