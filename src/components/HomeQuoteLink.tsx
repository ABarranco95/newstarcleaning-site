"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { siteQuoteHref } from "@/lib/siteQuoteContext";

type HomeQuoteLinkProps = { className: string; children: ReactNode };

const subscribeEmpty = () => () => {};
const getClientSearch = () => window.location.search.replace(/^\?/, "");
const getServerSearch = () => "";

export default function HomeQuoteLink({ className, children }: HomeQuoteLinkProps) {
  const pathname = usePathname();
  const search = useSyncExternalStore(subscribeEmpty, getClientSearch, getServerSearch);
  const href = siteQuoteHref(pathname, search);
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
