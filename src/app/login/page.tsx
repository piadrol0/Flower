import type { Metadata } from "next";
import { Login } from "@/components/account/login";
import { Photo } from "@/components/photo";

export const metadata: Metadata = { title: "ورود یا ثبت‌نام", description: "با شماره‌ی موبایل وارد حساب لوتو شوید و نشانی‌ها و سفارش‌هایتان را ببینید.", robots: { index: false } };

export default function LoginPage() {
  return (
    <div className="login">
      <div>
        <Login />
      </div>
      <Photo name="home/peonies" alt="" sizes="(min-width: 861px) 50vw, 100vw" eager />
    </div>
  );
}
