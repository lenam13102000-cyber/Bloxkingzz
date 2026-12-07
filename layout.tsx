import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BLOX KING",
  description: "Cửa hàng dịch vụ game BLOX KING"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi"><body>{children}</body></html>;
}
