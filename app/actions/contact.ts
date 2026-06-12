"use server";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name    = ((formData.get("name")    as string | null) ?? "").trim();
  const email   = ((formData.get("email")   as string | null) ?? "").trim();
  const subject = ((formData.get("subject") as string | null) ?? "").trim();
  const message = ((formData.get("message") as string | null) ?? "").trim();

  if (!name || !email || !subject || !message) {
    return { status: "error", message: "Lütfen tüm alanları doldurunuz." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Geçerli bir e-posta adresi giriniz." };
  }

  if (message.length < 10) {
    return { status: "error", message: "Mesaj en az 10 karakter olmalıdır." };
  }

  if (name.length > 100 || subject.length > 200 || message.length > 5000) {
    return { status: "error", message: "Girdi çok uzun." };
  }

  // E-posta göndermek için Resend entegrasyonu:
  //   1. npm install resend
  //   2. .env.local dosyasına: RESEND_API_KEY=re_xxxx
  //   3. Aşağıdaki bloğun yorumunu kaldırın:
  //
  // const { Resend } = await import("resend");
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: "portfolio@yourdomain.com",
  //   to: "muhammedemin.uyar0@gmail.com",
  //   replyTo: email,
  //   subject: `[Portfolio] ${subject}`,
  //   text: `Gönderen: ${name} <${email}>\n\n${message}`,
  // });

  return { status: "success" };
}
