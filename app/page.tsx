import Link from "next/link";
import { CiBank } from "react-icons/ci";
import { FiCreditCard, FiActivity, FiSmartphone } from "react-icons/fi"; 

export default function Home() {
  return (
    <div className="h-screen  flex flex-col">
      <nav className="flex justify-between items-center p-6 bg-white shadow-sm">
         <Link href={"/"}>
        <div className="flex items-center gap-2 text-bank-primary">
          <CiBank className="text-4xl" />
          <span className="text-xl font-bold">بانک پلاس</span>
        </div>
    </Link>
        
        <div className="flex gap-4">
          <Link 
            href="/login" 
            className="px-5 py-2 text-bank-primary font-medium hover:bg-indigo-50 rounded-lg transition hover:shadow-lg  shadow-md"
          >
            ورود
          </Link>
          <Link 
            href="/register" 
            className="px-4 py-2 bg-bank-primary text-white font-medium rounded-lg hover:bg-bank-primary transition hover:shadow-lg shadow-md"
          >
            ثبت‌ نام
          </Link>
        </div>
      </nav>

      <main className="flex flex-col grow">
        <section className="text-center py-20 px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-bank-text mb-6 leading-tight">
            بانکداری دیجیتال، <span className="text-bank-primary">سریع‌تر و هوشمندانه‌تر</span> از همیشه
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed">
            با پلتفرم نوین ما، حساب‌های خود را مدیریت کنید، تراکنش‌هایتان را زیر نظر بگیرید و پرداخت‌های الکترونیکی را در امن‌ترین بستر ممکن تجربه کنید.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8  rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex items-center flex-col justify-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-6">
                <FiCreditCard />
              </div>
              <h3 className="text-xl font-bold mb-3">مدیریت حساب‌ها</h3>
              <p className="text-slate-500  text-center text-sm leading-relaxed">
                موجودی حساب‌های خود را به صورت لحظه‌ای بررسی کنید و حساب‌های جدیدی برای پس‌انداز یا روزمره ایجاد کنید.
              </p>
            </div>

            <div className="flex items-center flex-col  bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-2xl mb-6">
                <FiActivity />
              </div>
              <h3 className="text-xl font-bold mb-3">مدیریت تراکنش‌ها</h3>
              <p className="text-slate-500 text-sm    text-center leading-relaxed">
                تاریخچه کامل ورودی‌ها و خروجی‌های خود را با جزئیات دقیق و دسته‌بندی‌های مشخص مشاهده و تحلیل کنید.
              </p>
            </div>

            <div className=" flex items-center flex-col  bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-2xl mb-6">
                <FiSmartphone />
              </div>
              <h3 className="text-xl font-bold mb-3">پرداخت الکترونیکی</h3>
              <p className="text-slate-500  text-center text-sm leading-relaxed">
                قبوض خود را پرداخت کنید، به حساب دیگران وجه انتقال دهید و خریدهای آنلاین خود را به سادگی مدیریت کنید.
              </p>
            </div>

          </div>
        </section>
      </main>

      <footer className="bg-bank-text  text-white py-8 text-center text-sm">
        <p className="mb-2">پشتیبانی ۲۴ ساعته: ۰۲۱-۱۲۳۴۵۶۷۸</p>
        <p> تمامی حقوق برای بانک پلاس محفوظ است.</p>
      </footer>
    </div>
  );
}