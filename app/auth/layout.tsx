import type { Metadata, Viewport } from "next";
import "./auth.css";

export const metadata: Metadata = { title: "Authentication | DROPS" };
export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
