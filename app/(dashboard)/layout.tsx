import NavbarLayout from "@/src/components/NavbarLayout";
import { ReactNode } from "react";
interface Props {
    children: ReactNode
}
export default function DashboardLayout({ children }:Props) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <NavbarLayout/>

      <main className="grow max-w-6xl mx-auto w-full p-6">
        {children}
      </main>
    </div>
  );
}