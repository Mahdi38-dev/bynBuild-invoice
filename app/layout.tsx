import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
const font = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400","600","700"], variable: "--font" });
export const metadata = { title: "InvoiceCraft", description: "Create. Send. Get Paid." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr" className={font.variable}><body>{children}</body></html>;
}
