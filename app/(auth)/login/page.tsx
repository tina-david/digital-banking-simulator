"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// import Cookies from 'js-cookie'; // ابزار مدیریت کوکی
import { useState } from 'react';
import axios from "axios";
import { useRouter } from "next/navigation";
const loginSchema = yup.object({
  email: yup
    .string()
    .required("وارد کردن ایمیل الزامی است")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "فرمت ایمیل نامعتبر است (مثال: user@gmail.com)",
    ),
  password: yup
    .string()
    .required("وارد کردن رمز عبور الزامی است")
    .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
});
type LoginFormValues = yup.InferType<typeof loginSchema>;
export default function LoginPage() {
  const router=useRouter();
  const [isLoading, setIsLoading] = useState(false); // استیت برای غیرفعال کردن دکمه موقع ارسال
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  // const onSubmit = (data:LoginFormValues) => {
  //   console.log("اطلاعات تایید شده و آماده ارسال:", data);
  // };
const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setServerError("");

    try {
   const response= await axios.post('/api/login',data)
    if(response.data.success){
      localStorage.setItem('auth-token',response.data.token)
      router.push('/accounts')
    }
      }catch(error){
console.error("login error:",error);
if(axios.isAxiosError(error)&& error.response ){
  setServerError(error.response.data.message||'خطایی رخ داده است.')

}else{
  setServerError(" ارتباط با سرور برقرار نشد.")
}
      }finally{
        setIsLoading(false)
      }

};
    
   ;
  return (
    <div className="bg-bank-bg min-h-screen flex flex-col justify-center items-center p-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8 flex flex-col items-center border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">
            ورود به حساب
          </h2>
          <p className="text-sm text-slate-500">
            برای دسترسی به پنل، اطلاعات خود را وارد کنید
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-5"
        >
          {serverError && (
            <div className='bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200 text-center'>
              {serverError}
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 pr-1">
              ایمیل
            </label>
            <input
              type="email"
              dir="ltr"
              placeholder="example@gmail.com"
              {...register("email")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.email ? "border-red-500 focus:border-red-500" : "border-slate-300 focus:border-bank-primary"}`}
            />
            {errors.email && (
              <span className="text-xs text-red-500 pr-1">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-700 pr-1">
              رمز عبور
            </label>
            <input
              type="password"
              dir="ltr"
              placeholder="••••••••"
              {...register("password")}
              className={`w-full border rounded-xl px-4 py-3 text-left outline-none transition-all focus:ring-2 focus:ring-indigo-100 ${errors.password ? "border-red-500 focus:border-re	d-500" : "border-slate-300 focus:border-bank-primary"}`}
            />
            {errors.password && (
              <span className="text-xs text-red-500 pr-1">
                {errors.password.message}
              </span>
            )}
          </div>

          <div className="flex justify-end">
            <Link
              href="#"
              className="text-xs text-slate-500 hover:text-bank-primary transition-colors"
            >
              رمز عبور خود را فراموش کرده‌اید؟
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer mt-2 w-full bg-bank-primary text-white font-bold py-3 rounded-xl shadow-md hover:opacity-90 transition-opacity"
          >
{isLoading ? 'در حال بررسی...' : 'ورود به پنل'}          </button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          حساب کاربری ندارید؟{" "}
          <Link
            href="/register"
            className="text-bank-primary font-bold hover:underline"
          >
            ثبت‌نام کنید
          </Link>
        </p>
      </div>
    </div>
  );
}
