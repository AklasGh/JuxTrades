"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  sectionId: string;
};

export function SectionLink({
  sectionId,
  onClick,
  children,
  ...props
}: SectionLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    if (pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    }
  };

  return (
    <Link href={`/#${sectionId}`} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
