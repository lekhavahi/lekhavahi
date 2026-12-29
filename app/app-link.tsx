// Temporarily hidden; uncomment the implementation below to restore the link.
export function AppLink({ className }: { className?: string }) {
  void className;
  return null;
}

/*
import { useTranslation } from "@/app/i18n/language";
import { ArrowUpRight } from "lucide-react";

export function AppLink({ className }: { className?: string }) {
  const t = useTranslation();
  return (
    <a className={className} href="https://app.lekhavahi.in">
      {t("open")} <ArrowUpRight aria-hidden="true" size={18} />
    </a>
  );
}
*/
