import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "只为你开的小饭馆｜情侣点单",
  description: "一方上菜单，一方来点菜。只属于两个人的私人小饭馆。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
