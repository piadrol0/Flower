"use client";

import { useState, type FormEvent } from "react";
import { saveDetails, useAccount, type Account } from "@/lib/account";
import { mobile } from "@/lib/checkout";
import { digits } from "@/lib/fa";
import { toast } from "@/lib/toast";
import { Field, phoneInput } from "../ui/field";

export function Details() {
  const account = useAccount();
  return account && <Form key={account.phone} account={account} />;
}

function Form({ account }: { account: Account }) {
  const [name, setName] = useState(account.name);
  const [family, setFamily] = useState(account.family);
  const [phone, setPhone] = useState(digits(account.phone));
  const [problem, setProblem] = useState<string>();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^09\d{9}$/.test(mobile(phone))) {
      setProblem("شماره‌ی موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.");
      document.getElementById("details-phone")?.focus();
      return;
    }
    saveDetails({ name: name.trim(), family: family.trim(), phone: mobile(phone) });
    toast("تغییرات ذخیره شد");
  };

  return (
    <>
      <h2 className="mb-4">مشخصات من</h2>
      <form noValidate onSubmit={submit} className="stack max-w-130">
        <div className="two">
          <Field id="details-name" label="نام">
            {(a) => <input {...a} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />}
          </Field>
          <Field id="details-family" label="نام خانوادگی">
            {(a) => <input {...a} value={family} onChange={(e) => setFamily(e.target.value)} autoComplete="family-name" />}
          </Field>
        </div>
        <Field id="details-phone" label="شماره‌ی موبایل" problem={problem}>
          {(a) => (
            <input
              {...a}
              {...phoneInput}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setProblem(undefined);
              }}
              autoComplete="tel"
            />
          )}
        </Field>
        <button type="submit" className="btn justify-self-start">
          ذخیره‌ی تغییرات
        </button>
      </form>
    </>
  );
}
