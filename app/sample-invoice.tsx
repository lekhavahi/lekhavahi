import { FileDown } from "lucide-react";
import { useTranslation } from "./i18n/language";
import styles from "./page.module.css";

export function SampleInvoice() {
  const t = useTranslation();
  return (
    <a
      className={styles.download}
      href="/LekhaVahi-sample-invoice.pdf"
      download
    >
      <FileDown size={19} aria-hidden="true" />
      {t("downloadInvoice")}
    </a>
  );
}
