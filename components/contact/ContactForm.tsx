"use client";

import { useActionState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions/contact";

const labelCls =
  "block text-[11px] font-mono text-white/28 uppercase tracking-[0.15em] mb-1.5";

const inputCls =
  "w-full px-4 py-2.5 rounded-xl text-sm text-white/72 placeholder:text-white/15 " +
  "bg-white/[0.03] border border-white/[0.07] " +
  "focus:border-[#6366f1]/40 focus:ring-1 focus:ring-[#6366f1]/15 focus:outline-none " +
  "transition-all duration-200";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<ContactState, FormData>(
    sendMessage,
    { status: "idle" },
  );

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
        <div className="size-14 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/[0.18] flex items-center justify-center">
          <CheckCircle size={24} className="text-emerald-400" />
        </div>
        <div>
          <p className="text-[15px] font-medium text-white/78 mb-1">Mesajınız alındı!</p>
          <p className="text-[13px] text-white/35 leading-relaxed max-w-xs mx-auto">
            En kısa sürede{" "}
            <span className="text-white/50">muhammedemin.uyar0@gmail.com</span>{" "}
            adresinden geri dönüş yapacağım.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Ad Soyad</label>
          <input
            id="cf-name" name="name" type="text" required autoComplete="name"
            placeholder="Adınız Soyadınız"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>E-posta</label>
          <input
            id="cf-email" name="email" type="email" required autoComplete="email"
            placeholder="ornek@gmail.com"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-subject" className={labelCls}>Konu</label>
        <input
          id="cf-subject" name="subject" type="text" required
          placeholder="Mesajınızın konusu"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="cf-message" className={labelCls}>Mesaj</label>
        <textarea
          id="cf-message" name="message" rows={5} required
          placeholder="Mesajınızı buraya yazın..."
          className={`${inputCls} resize-none leading-relaxed`}
        />
      </div>

      {state.status === "error" && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/[0.07] border border-red-500/[0.15] text-red-400/80 text-[13px]">
          <AlertCircle size={14} className="shrink-0" />
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="
          w-full inline-flex items-center justify-center gap-2 px-5 py-2.5
          rounded-xl bg-white text-[#0a0a0a] text-sm font-medium
          hover:bg-white/90 active:scale-[0.98]
          disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100
          transition-all duration-200
        "
      >
        {isPending ? (
          <>
            <span className="size-3.5 rounded-full border-2 border-[#0a0a0a]/25 border-t-[#0a0a0a] animate-spin" />
            Gönderiliyor...
          </>
        ) : (
          <>
            <Send size={14} />
            Gönder
          </>
        )}
      </button>
    </form>
  );
}
