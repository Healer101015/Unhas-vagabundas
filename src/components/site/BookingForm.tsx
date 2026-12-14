import { useState, type FormEvent } from "react";
import { SERVICES, contactLink, hasWhatsApp } from "@/lib/business";

export function BookingForm() {
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") ?? "").trim();
    const servico = String(f.get("servico") ?? "");
    const data = String(f.get("data") ?? "");
    const obs = String(f.get("obs") ?? "").trim();
    const dataFmt = data ? data.split("-").reverse().join("/") : "a combinar";
    const msg = `Olá, Beatriz! Me chamo ${nome} e gostaria de agendar: ${servico}.\nData de preferência: ${dataFmt}.${obs ? `\nObservações: ${obs}` : ""}`;
    if (!hasWhatsApp()) {
      try { await navigator.clipboard.writeText(msg); setCopied(true); } catch { /* sem permissão */ }
    }
    window.open(contactLink(msg), "_blank", "noopener,noreferrer");
  }

  const field = "w-full border-b border-input bg-transparent py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden transition-colors";
  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <label className="grid gap-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Seu nome
        <input name="nome" required maxLength={60} className={field} placeholder="Como podemos te chamar?" />
      </label>
      <label className="grid gap-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Serviço
        <select name="servico" required defaultValue="" className={field}>
          <option value="" disabled>Escolha um serviço</option>
          {SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Data de preferência (opcional)
        <input type="date" name="data" className={field} />
      </label>
      <label className="grid gap-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Observações (opcional)
        <textarea name="obs" rows={2} maxLength={300} className={field} placeholder="Formato, cor, horário..." />
      </label>
      <button type="submit" className="mt-2 bg-primary px-8 py-4 text-sm uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-primary/90">
        {hasWhatsApp() ? "Enviar pelo WhatsApp" : "Enviar pelo Instagram"}
      </button>
      {copied && (
        <p role="status" className="text-sm text-muted-foreground">
          Sua mensagem foi copiada — é só colar na conversa do Instagram que abriu.
        </p>
      )}
    </form>
  );
}
