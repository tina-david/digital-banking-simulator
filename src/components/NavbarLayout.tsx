"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiBank } from "react-icons/ci";

export default function NavbarLayout() {
  const path = usePathname();
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-sm border-b border-slate-100">
      <div className="flex items-center gap-8">
        <Link
          href="/accounts"
          className="flex items-center gap-2 text-indigo-700 hover:opacity-80 transition"
        >
          <CiBank className="text-4xl" />
          <span className="text-xl font-bold">بانک پلاس</span>
        </Link>

        <div className="hidden md:flex gap-6 text-m  font-bold text-slate-600">
          <Link
            href="/accounts"
            className={`transition  ${
              path === "/accounts"
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "text-bank-secondary hover:text-indigo-600"
            }`}
          >
            حساب‌های من
          </Link>
          <Link
            href="/transactions"
            className={`transition  ${
              path === "/transactions"
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "text-bank-secondary hover:text-indigo-600"
            }`}
          >
            تراکنش‌ها
          </Link>
          <Link
            href="/payments"
            className={`transition  ${
              path === "/payments"
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "text-bank-secondary hover:text-indigo-600"
            }`}
          >
            پرداخت‌ها
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-bold text-slate-700 hidden sm:inline-block">
          خوش آمدید، کاربر عزیز
        </span>
        <button className="cursor-pointer px-4 py-1 text-bank-danger font-medium hover:bg-red-50 rounded-lg transition border border-red-100">
          خروج
        </button>
      </div>
    </nav>
  );
}
