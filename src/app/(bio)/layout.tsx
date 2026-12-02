import type { Viewport } from "next";
import { BRAND } from "@/constants/brand";

export const viewport: Viewport = {
  themeColor: BRAND.colors.regalBlue,
  viewportFit: "cover",
};

export default function BioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
