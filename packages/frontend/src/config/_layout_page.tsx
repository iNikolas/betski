import Footer from "@/app/components/Footer";
import { ReactNode } from "react";

export default function LayoutPage({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
