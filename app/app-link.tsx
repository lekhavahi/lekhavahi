import { ArrowUpRight } from "lucide-react";

export function AppLink({ className }: { className?: string }) {
  return (
    <a className={className} href="https://app.lekhavahi.in">
      Open app <ArrowUpRight aria-hidden="true" size={18} />
    </a>
  );
}
