import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Engineering Lab",
  description: "Office hours and feedback",
};

const menu = [
  { href: "/", label: "Home" },
  { href: "/office-hours", label: "Office Hours" },
  { href: "/feedback", label: "Feedback" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <header>
          <strong>Web Engineering Lab</strong>
          <nav aria-label="Main">
            <ul>
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="nav-link">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="main-content">{children}</main>
        <footer>
          <address>Contact your instructor for help.</address>
        </footer>
      </body>
    </html>
  );
}
