"use client";
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// ۱. تعریف قوانین (Schema) با Yup
// اینجا بهش می‌گیم دقیقا چه انتظاری از ورودی‌ها داریم
const loginSchema = yup.object({
  email: yup.string()
    .email('فرمت ایمیل نامعتبر است')
    .required('وارد کردن ایمیل الزامی است'),
  password: yup.string()
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد')
    .required('وارد کردن رمز عبور الزامی است'),
});

export default function LoginPage() {
  // ۲. راه‌اندازی React Hook Form و وصل کردنش به قوانین Yup
  const { 
    register, // برای وصل کردن اینپوت‌ها به فرم
    handleSubmit, // برای مدیریت زمان کلیک روی دکمه ورود
    formState: { errors } // برای گرفتن ارورها
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  // ۳. تابعی که فقط در صورت نداشتن ارور اجرا میشه
  const onSubmit = (data) => {
    // فعلا دیتا رو توی کنسول چاپ می‌کنیم تا تو مرحله بعد بفرستیمش برای API
    console.log("اطلاعات تایید شده و آماده ارسال:", data);
  };

  return (
    <div className='bg-bank-bg min-h-screen flex flex-col justify-center items-center p-4'>
      <div className='bg-white shadow-xl rounded-2xl w-full max-w-md p-8 flex flex-col items-center border border-slate-100'>
        
        <div className='text-center mb-8'>
          <h2 className='text-2xl font-extrabold text-slate-800 mb-2'>ورود به حساب</h2>
          <p className='text-sm text-slate-500'>برای دسترسی به پنل، اطلاعات خود را وارد کنید</p>
        </div>

        {/* ۴. وصل کردن فرم به تابع handleSubmit */}
        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-5'>
          
          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-semibold text-slate-700 pr-1'>ایمیل</label>
            <input 
              type="email" 
              dir='ltr' 
              placeholder='example@gmail.com' 
              // ۵. ثبت کردن اینپوت در سیستم Hook Form با نام "email"
              {...register("email")}
              // اگه ارور داشت، کادرش قرمز بشه
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-bank-primary'}`}
            />
            {/* ۶. نمایش متن خطای ایمیل در صورت وجود */}
            {errors.email && <span className='text-xs text-red-500 pr-1'>{errors.email.message}</span>}
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-semibold text-slate-700 pr-1'>رمز عبور</label>
            <input 
              type="password" 
              dir='ltr'
              placeholder='••••••••'
              {...register("password")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.password ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-bank-primary'}`}
            />
            {errors.password && <span className='text-xs text-red-500 pr-1'>{errors.password.message}</span>}
          </div>

          <div className='flex justify-end'>
            <Link href="#" className='text-xs text-slate-500 hover:text-bank-primary transition-colors'>
              رمز عبور خود را فراموش کرده‌اید؟
            </Link>
          </div>

          <button 
            type="submit" 
            className='mt-2 w-full bg-bank-primary text-white font-bold py-3 rounded-xl shadow-md hover:opacity-90 transition-opacity'
          >
            ورود به پنل
          </button>

        </form>

        <p className='mt-6 text-sm text-slate-600'>
          حساب کاربری ندارید؟ {' '}
          <Link href="/register" className='text-bank-primary font-bold hover:underline'>
            ثبت‌نام کنید
          </Link>
        </p>

      </div>
    </div>
  );
}