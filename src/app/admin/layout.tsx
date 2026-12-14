import type { Metadata } from "next";
import Link from "next/link";

import { Wordmark } from "@/components/wordmark";

// Private: keep the admin pages out of search engines and link previews.
export const metadata: Metadata = {
  title: "Admin · OnCue",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[70rem] px-5 pt-8 pb-16 md:px-10 md:pt-7">
      <header className="flex items-center gap-3">
        <Link href="/" aria-label="OnCue home">
          <Wordmark />
        </Link>
        <span className="eyebrow mt-1">Admin</span>
      </header>
      {children}
    </div>
  );
}
