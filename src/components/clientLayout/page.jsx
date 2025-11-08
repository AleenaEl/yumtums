"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/navbar/page";
import { Footer } from "@/components/footer/page";

export function ClientLayout({ children }) {
  const pathname = usePathname();
  const currentPage =
    pathname === "/" ? "home" : pathname.slice(1).split("/")[0];

  return (
    <div className="min-h-screen flex flex-col bg-black">
      {currentPage !== "auth" && <Navbar currentPage={currentPage} />}

      <main className="flex-1">{children}</main>

      {currentPage !== "auth" && <Footer />}
      <Toaster position="top-center" richColors />
    </div>
  );
}
