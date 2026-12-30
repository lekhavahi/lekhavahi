import { notFound } from "next/navigation";
import { ErrorPreview } from "./error-preview";

export default function Test500Page() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <ErrorPreview />;
}
