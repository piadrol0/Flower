"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { signIn, useAccount } from "@/lib/account";
import { mobile } from "@/lib/checkout";
import { digits, latinDigits } from "@/lib/fa";
import { Field, phoneInput } from "../ui/field";

const LENGTH = 5;

/** A mobile number, then the code that would be sent to it. This is a sample, so nothing is sent and the page says so. */
export function Login() {
  const router = useRouter();
  const account = useAccount();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [problem, setProblem] = useState<string>();
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (account) router.replace("/account");
  }, [account, router]);

  const turn = (to: typeof step) => {
    setStep(to);
    setCode("");
    setProblem(undefined);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step === "phone") {
      if (/^09\d{9}$/.test(mobile(phone))) return turn("code");
      setProblem("شماره‌ی موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.");
    } else {
      if (code.length === LENGTH) return signIn(mobile(phone));
      setProblem("کد پنج رقم دارد.");
    }
    field.current?.focus();
  };

  return (
    <form noValidate onSubmit={submit}>
      {step === "phone" ? (
        <>
          <div>
            <h1>ورود یا ثبت‌نام</h1>
            <p className="text-soft">شماره‌ی موبایلتان را بنویسید. رمز لازم نیست؛ با کدی که می‌گیرید وارد می‌شوید.</p>
          </div>
          <Field id="mobile" label="شماره‌ی موبایل" problem={problem}>
            {(a) => (
              <input
                {...a}
                {...phoneInput}
                ref={field}
                name="mobile"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setProblem(undefined);
                }}
              />
            )}
          </Field>
          <button type="submit" className="btn">
            دریافت کد
          </button>
          <p className="small text-soft">برای خرید، ساختن حساب لازم نیست. با حساب، نشانی‌ها و سفارش‌های قبلی‌تان همیشه آماده‌اند.</p>
        </>
      ) : (
        <>
          <div>
            <h1>کد را وارد کنید</h1>
            <p className="text-soft">
              {"کد پنج‌رقمی شماره‌ی "}
              <span dir="ltr" className="inline-block">
                {digits(mobile(phone))}
              </span>
            </p>
          </div>
          <div>
            <div className="code">
              <input
                ref={field}
                name="code"
                autoFocus
                autoComplete="one-time-code"
                inputMode="numeric"
                maxLength={LENGTH}
                value={code}
                aria-label="کد پنج‌رقمی"
                aria-invalid={problem ? true : undefined}
                aria-describedby={problem ? "code-problem" : undefined}
                onChange={(e) => {
                  setCode(latinDigits(e.target.value).replace(/\D/g, "").slice(0, LENGTH));
                  setProblem(undefined);
                }}
              />
              {Array.from({ length: LENGTH }, (_, i) => (
                <span key={i} aria-hidden data-at={i === Math.min(code.length, LENGTH - 1) ? "" : undefined}>
                  {digits(code[i] ?? "")}
                </span>
              ))}
            </div>
            {problem && (
              <p id="code-problem" className="problem">
                {problem}
              </p>
            )}
          </div>
          <button type="submit" className="btn">
            ورود
          </button>
          <button type="button" className="more min-h-10 justify-self-start" onClick={() => turn("phone")}>
            تغییر شماره
          </button>
        </>
      )}
      <p className="small border-t border-line pt-4 text-soft">نسخه‌ی نمونه است؛ پیامکی فرستاده نمی‌شود و هر کد پنج‌رقمی پذیرفته می‌شود.</p>
    </form>
  );
}
