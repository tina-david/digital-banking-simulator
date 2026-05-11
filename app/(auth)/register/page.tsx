"use client";

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const registerSchema = yup.object({
  email: yup.string()
    .required('وارد کردن ایمیل الزامی است')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 
      'فرمت ایمیل نامعتبر است'
    ),
  password: yup.string()
    .required('وارد کردن رمز عبور الزامی است')
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'),
  
  confirmPassword: yup.string()
    .required('تایید رمز عبور الزامی است')
    .oneOf([yup.ref('password')], 'رمز عبور و تایید آن یکسان نیستند') 
});

export default function RegisterPage() {
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = (data) => {
    console.log("اطلاعات ثبت‌نام تایید شد:", data);
  };

  return (
    <div className='bg-bank-bg min-h-screen flex flex-col justify-center items-center p-4'>
      <div className='bg-white shadow-xl rounded-2xl w-full max-w-md p-8 flex flex-col items-center border border-slate-100'>
        
        <div className='text-center mb-8'>
          <h2 className='text-2xl font-extrabold text-slate-800 mb-2'>ایجاد حساب کاربری</h2>
          <p className='text-sm text-slate-500'>به بانک پلاس خوش آمدید! فرم زیر را پر کنید</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-5'>
          
          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-semibold text-slate-700 pr-1'>ایمیل</label>
            <input 
              type="email" dir='ltr' placeholder='example@gmail.com' 
              {...register("email")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-bank-primary'}`}
            />
            {errors.email && <span className='text-xs text-red-500 pr-1'>{errors.email.message}</span>}
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-semibold text-slate-700 pr-1'>رمز عبور</label>
            <input 
              type="password" dir='ltr' placeholder='••••••••'
              {...register("password")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.password ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-bank-primary'}`}
            />
            {errors.password && <span className='text-xs text-red-500 pr-1'>{errors.password.message}</span>}
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className='text-sm font-semibold text-slate-700 pr-1'>تکرار رمز عبور</label>
            <input 
              type="password" dir='ltr' placeholder='••••••••'
              {...register("confirmPassword")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.confirmPassword ? 'border-red-500 focus:border-red-500' : 'border-slate-300 focus:border-bank-primary'}`}
            />
            {errors.confirmPassword && <span className='text-xs text-red-500 pr-1'>{errors.confirmPassword.message}</span>}
          </div>

          <button 
            type="submit" 
            className='mt-4 w-full bg-bank-primary text-white font-bold py-3 rounded-xl shadow-md hover:opacity-90 transition-opacity'
          >
            ثبت‌نام 
          </button>

        </form>

        <p className='mt-6 text-sm text-slate-600'>
          قبلاً ثبت‌نام کرده‌اید؟ {' '}
          <Link href="/login" className='text-bank-primary font-bold hover:underline'>
            وارد شوید
          </Link>
        </p>

      </div>
    </div>
  );
}