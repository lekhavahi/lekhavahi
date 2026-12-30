"use client";

import { ErrorScreen } from "../error-screen";

export function ErrorPreview() {
  return <ErrorScreen retry={() => window.location.reload()} />;
}
