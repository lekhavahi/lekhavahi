"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChartNoAxesCombined,
  House,
  LifeBuoy,
  Mail,
  Menu,
  ReceiptIndianRupee,
  Smartphone,
  X,
} from "lucide-react";
import { AppLink } from "./app-link";
import { LanguageSelector, Navigation, useTranslation } from "./i18n/language";
import styles from "./header-navigation.module.css";

const links = [
  { label: "home", href: "/", icon: House },
  { label: "preview", href: "/#preview", icon: Smartphone },
  { label: "reports", href: "/#reports", icon: ChartNoAxesCombined },
  { label: "pricing", href: "/pricing", icon: ReceiptIndianRupee },
  { label: "story", href: "/our-story", icon: BookOpen },
  { label: "support", href: "/support", icon: LifeBuoy },
  { label: "contact", href: "/contact", icon: Mail },
] as const;

export function HeaderNavigation() {
  const t = useTranslation();
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px)");
    const close = () => drawer.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  function renderLinks(mobile: boolean) {
    return links.map(({ label, href, icon: Icon }) => (
      <Link
        key={href}
        href={href}
        aria-current={href === pathname ? "page" : undefined}
        onNavigate={mobile ? () => drawer.current?.close() : undefined}
      >
        {mobile && <Icon size={21} strokeWidth={1.7} aria-hidden="true" />}
        {t(label)}
      </Link>
    ));
  }

  return (
    <>
      <div className={styles.desktop}>
        <Navigation label="main">{renderLinks(false)}</Navigation>
      </div>
      <div className={styles.actions}>
        <LanguageSelector />
        <AppLink className={styles.open} />
        <button
          className={styles.toggle}
          type="button"
          aria-label={t("openMenu")}
          aria-haspopup="dialog"
          aria-controls="mobile-navigation"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>
      <dialog
        id="mobile-navigation"
        ref={drawer}
        className={styles.drawer}
        aria-labelledby="menu-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current?.close();
        }}
      >
        <div className={styles.panel}>
          <div className={styles.heading}>
            <h2 id="menu-title">{t("menu")}</h2>
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={() => drawer.current?.close()}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          <Navigation label="main">{renderLinks(true)}</Navigation>
          <AppLink className={styles.drawerApp} />
        </div>
      </dialog>
    </>
  );
}
