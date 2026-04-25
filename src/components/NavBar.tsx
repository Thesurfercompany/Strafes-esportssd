"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function NavBar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { path: "/", label: t("navHome") },
    { path: "/matches", label: t("navMatches") },
    { path: "/tournaments", label: t("navTournaments") },
    { path: "/news", label: t("navNews") },
    { path: "/stats", label: t("navStats") },
    { path: "/ai", label: "AI" },
  ];

  return (
    <nav className="container-wide flex justify-start items-center gap-x-10 h-14">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            href={item.path}
            className={isActive ? "nav-link nav-link-active" : "nav-link"}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
