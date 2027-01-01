"use client";

import { useState, type FormEvent } from "react";
import { removeAddress, saveAddress, useAccount, type Address } from "@/lib/account";
import { mobile } from "@/lib/checkout";
import { AREAS, type AreaId } from "@/lib/delivery";
import { digits } from "@/lib/fa";
import { toast } from "@/lib/toast";
import { Field, phoneInput } from "../ui/field";
import { Icon } from "../ui/icon";
import { Sheet } from "../ui/sheet";

const isSample = (a: Address) => a.id.startsWith("sample");

export function Addresses() {
  const account = useAccount();
  const [editing, setEditing] = useState<Address | "new" | null>(null);
  if (!account) return null;
  const { addresses } = account;

  return (
    <>
      <h2 className="mb-1">نشانی‌ها</h2>
      <p className="small mb-5 text-soft">{addresses.some(isSample) ? "نشانی‌های نمونه را ویرایش یا حذف کنید و نشانی خودتان را بنویسید." : "هنگام سفارش، با یک کلیک انتخابشان می‌کنید."}</p>
      <ul className="addresses">
        {addresses.map((a) => (
          <li key={a.id} className="flex flex-col">
            <h3 className="text-body">{a.title}</h3>
            <p className="small text-soft">{a.phone ? `${a.to}، ${digits(a.phone)}` : a.to}</p>
            <p className="mb-2">{a.text}</p>
            <div className="small mt-auto flex gap-5 font-medium text-wine">
              <button type="button" className="underlined min-h-10" onClick={() => setEditing(a)} aria-label={`ویرایش ${a.title}`}>
                ویرایش
              </button>
              <button
                type="button"
                className="underlined min-h-10"
                aria-label={`حذف ${a.title}`}
                onClick={() => {
                  const back = removeAddress(a.id);
                  toast(`نشانی «${a.title}» حذف شد`, { label: "بازگرداندن", run: back });
                }}
              >
                حذف
              </button>
            </div>
          </li>
        ))}
        <li className="border-0! p-0!">
          <button type="button" onClick={() => setEditing("new")} className="flex min-h-28 size-full items-center justify-center gap-2.5 rounded-photo border border-dashed border-edge font-medium text-wine hover:border-wine">
            <Icon name="plus" />
            نشانی تازه
          </button>
        </li>
      </ul>

      <Sheet open={editing !== null} onClose={() => setEditing(null)} side="end" title={editing === "new" ? "نشانی تازه" : "ویرایش نشانی"}>
        {editing && <Editor key={editing === "new" ? "new" : editing.id} was={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />}
      </Sheet>
    </>
  );
}

type Draft = Omit<Address, "id">;

function Editor({ was, onDone }: { was?: Address; onDone: () => void }) {
  const [draft, setDraft] = useState<Draft>(() => (was ? { ...was, phone: digits(was.phone) } : { title: "", to: "", phone: "", area: AREAS[0].id, text: "" }));
  const [problems, setProblems] = useState<Partial<Record<keyof Draft, string>>>({});

  const set = (key: keyof Draft, value: string) => {
    setDraft({ ...draft, [key]: value });
    setProblems({ ...problems, [key]: undefined });
  };
  const input = (key: keyof Draft) => ({ value: draft[key], onChange: (e: { target: { value: string } }) => set(key, e.target.value) });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = {
      ...(draft.title.trim() ? {} : { title: "یک نام کوتاه بنویسید، مثل خانه یا محل کار." }),
      ...(draft.to.trim().length > 1 ? {} : { to: "نام گیرنده را وارد کنید." }),
      ...(!draft.phone.trim() || /^09\d{9}$/.test(mobile(draft.phone)) ? {} : { phone: "شماره‌ی موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود." }),
      ...(draft.text.trim().length > 9 ? {} : { text: "نشانی را کامل بنویسید: خیابان، کوچه، پلاک و واحد." }),
    };
    setProblems(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`address-${first}`)?.focus();
      return;
    }
    // A sample that was changed is the visitor's own from then on.
    if (was && isSample(was)) removeAddress(was.id);
    saveAddress({ id: was && !isSample(was) ? was.id : String(Date.now()), title: draft.title.trim(), to: draft.to.trim(), phone: draft.phone.trim() ? mobile(draft.phone) : "", area: draft.area, text: draft.text.trim() });
    toast("نشانی ذخیره شد");
    onDone();
  };

  return (
    <form noValidate onSubmit={submit} className="stack py-5">
      <Field id="address-title" label="نام نشانی" problem={problems.title}>
        {(a) => <input {...a} {...input("title")} placeholder="خانه، محل کار…" autoComplete="off" />}
      </Field>
      <Field id="address-to" label="نام گیرنده" problem={problems.to}>
        {(a) => <input {...a} {...input("to")} autoComplete="off" />}
      </Field>
      <Field id="address-phone" label="موبایل گیرنده (اختیاری)" problem={problems.phone}>
        {(a) => <input {...a} {...phoneInput} {...input("phone")} autoComplete="off" />}
      </Field>
      <fieldset className="min-w-0">
        <legend className="legend">محدوده‌ی ارسال</legend>
        <div className="opts opts-even">
          {AREAS.map((a) => (
            <label key={a.id} className="opt">
              <input type="radio" name="address-area" checked={draft.area === a.id} onChange={() => set("area", a.id satisfies AreaId)} className="sr-only" />
              {a.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field id="address-text" label="نشانی" problem={problems.text}>
        {(a) => <textarea {...a} {...input("text")} rows={3} autoComplete="street-address" placeholder="خیابان، کوچه، پلاک و واحد" />}
      </Field>
      <button type="submit" className="btn">
        ذخیره‌ی نشانی
      </button>
    </form>
  );
}
