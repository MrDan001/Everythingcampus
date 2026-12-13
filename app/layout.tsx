import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everything Campus — Your Campus. Everything You Need.",
  description: "The student-powered marketplace for campus errands, skills, services and opportunities across Nigeria.",
  applicationName: "Everything Campus",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}