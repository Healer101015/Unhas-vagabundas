import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, MapPin, Clock, Menu, X, Coffee, Sparkles, MessageCircle, Phone } from "lucide-react";
import img1 from "@/assets/nails-unha1.webp.asset.json";
import img2 from "@/assets/nails-unha2.webp.asset.json";
import img3 from "@/assets/nails-unha33.webp.asset.json";
import studio from "@/assets/nails-unha4.webp.asset.json";
import img5 from "@/assets/nails-unha5.webp.asset.json";
import bia1 from "@/assets/bia-proprietaria-1.jpg.asset.json";
import bia2 from "@/assets/bia-proprietaria-2.jpg.asset.json";
import {
  ADDRESS, HOURS, INSTAGRAM_HANDLE, INSTAGRAM_URL, MAPS_EMBED, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, REVIEWS, SERVICES, contactLink, hasWhatsApp,
} from "@/lib/business";
import { Reveal, Eyebrow } from "@/components/site/Reveal";
import { BookingForm } from "@/components/site/BookingForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beatriz Freitas · Nails Flow — Unhas de alto padrão em Caruaru-PE" },
      { name: "description", content: "Unhas em gel, fibra de vidro, tips, manutenção e manicure no bairro Maurício de Nassau, Caruaru-PE. Agende seu horário." },
      { property: "og:title", content: "Beatriz Freitas · Nails Flow" },
      { property: "og:description", content: "Unhas de alto padrão em Caruaru-PE: gel, fibra de vidro, tips e manicure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "NailSalon", name: "Beatriz Freitas - Nails Flow",
        address: { "@type": "PostalAddress", streetAddress: "R. Visc. de Inhaúma, 1124", addressLocality: "Caruaru", addressRegion: "PE", postalCode: "55014-410", addressCountry: "BR" },
        sameAs: [INSTAGRAM_URL],
        openingHours: ["Tu 09:00-12:00", "Tu 13:00-19:00", "Fr 09:00-12:00", "Fr 13:00-19:00", "We,Th,Sa 08:00-14:00"],
      }),
    }],
  }),
  component: Index,
});

const NAV = [
  { href: "#sobre", label: "O estúdio" },
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];
const BOOK_MSG = "Olá, Beatriz! Gostaria de agendar um horário.";

function Index() {
  const [open, setOpen] = useState(false);
  const bookLabel = hasWhatsApp() ? "Agendar pelo WhatsApp" : "Agendar pelo Instagram";
  return (
    <div className="bg-background text-foreground">
      {/* Cabeçalho */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#inicio" className="leading-none">
            <span className="block font-serif text-2xl tracking-wide">Bia Freitas</span>
            <span className="block text-[10px] uppercase tracking-[0.45em] text-gold">Nails Flow</span>
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm tracking-wide text-muted-foreground transition hover:text-foreground">{n.label}</a>
            ))}
            <a href="#agendar" className="bg-primary px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-primary-foreground hover:bg-primary/90">Agendar</a>
          </nav>
          <button className="lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav aria-label="Menu móvel" className="border-t border-border bg-background px-5 pb-6 lg:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-border/60 py-4 font-serif text-xl">{n.label}</a>
            ))}
            <a href="#agendar" onClick={() => setOpen(false)} className="mt-5 block bg-primary py-3.5 text-center text-xs uppercase tracking-[0.25em] text-primary-foreground">Agendar horário</a>
          </nav>
        )}
      </header>

      <main>
        {/* Abertura */}
        <section id="inicio" className="relative overflow-hidden pt-28 md:pt-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <Eyebrow>Caruaru · PE</Eyebrow>
              <h1 className="text-5xl leading-[1.02] sm:text-6xl lg:text-7xl xl:text-8xl">
                Unhas de <em className="text-gold-gradient">alto padrão</em>, feitas com calma e cuidado.
              </h1>
              <p className="mt-7 max-w-lg text-lg font-light leading-relaxed text-muted-foreground">
                Gel, fibra de vidro e tips com acabamento natural e elegante — em um espaço aconchegante, com cuidado e excelência.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#agendar" className="bg-primary px-8 py-4 text-center text-xs uppercase tracking-[0.25em] text-primary-foreground shadow-soft hover:bg-primary/90">Agendar horário</a>
                <a href="#servicos" className="border border-primary/25 px-8 py-4 text-center text-xs uppercase tracking-[0.25em] hover:border-gold hover:text-gold">Ver serviços</a>
              </div>
            </div>
            <div className="relative animate-in fade-in duration-1000">
              <div className="relative mx-auto max-w-md lg:ml-auto">
                <div className="absolute -top-4 left-4 h-full w-full border sm:-left-6 sm:-top-6 border-gold/60" aria-hidden />
                <img src={bia1.url} alt="Beatriz Freitas sorrindo de frente, segurando um estojo com brocas de manicure" fetchPriority="high" width={1153} height={1541} className="relative aspect-[4/5] w-full object-cover object-top shadow-soft" />
                <div className="absolute -bottom-8 -left-4 hidden w-44 border-4 border-background shadow-soft sm:block md:-left-16">
                  <img src={bia2.url} alt="Beatriz Freitas com a cabeça inclinada, sorrindo ao lado do estojo de brocas" width={1150} height={1545} className="aspect-[3/4] w-full object-cover object-top" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Faixa */}
        <div className="bg-primary py-5 text-primary-foreground">
          <p className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-2 px-5 text-xs uppercase tracking-[0.35em]">
            {["Unhas em gel", "Fibra de vidro", "Tips", "Manutenção", "Manicure"].map((t) => (
              <span key={t} className="flex items-center gap-10"><span className="text-gold">✦</span>{t}</span>
            ))}
          </p>
        </div>

        {/* Estúdio */}
        <section id="sobre" className="scroll-mt-20 py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
            <Reveal>
              <img src={studio.url} alt="Interior do estúdio Nails Flow, com cadeiras azuis e detalhes dourados" loading="lazy" width={287} height={510} className="mx-auto aspect-[4/5] w-full max-w-md object-cover shadow-soft" />
            </Reveal>
            <Reveal delay={100}>
              <Eyebrow>O estúdio</Eyebrow>
              <h2 className="text-4xl leading-tight md:text-5xl">Um momento só seu, do primeiro cafezinho ao último detalhe.</h2>
              <p className="mt-6 text-lg font-light leading-relaxed text-muted-foreground">
                No Nails Flow, Beatriz Freitas cuida de cada unha com técnica e capricho para um resultado bonito e natural. O espaço é limpo, organizado e acolhedor — pensado para você relaxar enquanto é atendida.
              </p>
              <ul className="mt-10 grid gap-6 sm:grid-cols-3">
                {[
                  { icon: Sparkles, t: "Acabamento natural" },
                  { icon: Clock, t: "Pontualidade" },
                  { icon: Coffee, t: "Cafezinho especial" },
                ].map(({ icon: I, t }) => (
                  <li key={t} className="border-t border-gold/50 pt-4">
                    <I className="mb-3 h-5 w-5 text-gold" aria-hidden />
                    <span className="text-sm tracking-wide">{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="scroll-mt-20 bg-secondary py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-14 max-w-2xl">
              <Eyebrow>Serviços</Eyebrow>
              <h2 className="text-4xl md:text-5xl">Técnicas para cada estilo de mão.</h2>
            </Reveal>
            <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <Reveal key={s.name} delay={i * 80} className="group bg-background p-8 transition-colors hover:bg-card md:p-10">
                  <span className="font-serif text-3xl text-gold">0{i + 1}</span>
                  <h3 className="mt-6 text-2xl">{s.name}</h3>
                  <p className="mt-3 font-light leading-relaxed text-muted-foreground">{s.text}</p>
                  <a href={contactLink(`Olá, Beatriz! Gostaria de saber mais sobre: ${s.name}.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-primary underline-offset-8 group-hover:underline">
                    Consultar valores →
                  </a>
                </Reveal>
              ))}
              <div className="flex flex-col justify-center bg-primary p-8 text-primary-foreground md:p-10">
                <h3 className="text-2xl">Não sabe qual escolher?</h3>
                <p className="mt-3 font-light opacity-80">Conte como você gosta das suas unhas e a Beatriz indica a melhor técnica.</p>
                <a href="#agendar" className="mt-6 self-start bg-gold-gradient px-6 py-3 text-xs uppercase tracking-[0.25em] text-accent-foreground">Falar com ela</a>
              </div>
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section id="galeria" className="scroll-mt-20 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Galeria</Eyebrow>
                <h2 className="text-4xl md:text-5xl">Trabalhos recentes</h2>
              </div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm tracking-wide hover:text-gold">
                <Instagram className="h-4 w-4" aria-hidden /> Veja mais em @{INSTAGRAM_HANDLE}
              </a>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {[
                { src: img2.url, alt: "Unhas quadradas em degradê com anel dourado", cls: "md:row-span-2 aspect-[3/4] md:aspect-auto" },
                { src: img3.url, alt: "Mão com unhas nude segurando joia perolada", cls: "md:col-span-2 aspect-[16/9]" },
                { src: img1.url, alt: "Unhas amendoadas peroladas", cls: "aspect-[3/4] md:row-span-2 md:aspect-auto" },
                { src: img5.url, alt: "Unhas curtas em tom rosado com anel de coração", cls: "col-span-2 aspect-[16/9]" },
              ].map((g) => (
                <Reveal key={g.alt} className={`overflow-hidden ${g.cls}`}>
                  <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" className="scroll-mt-20 bg-primary py-24 text-primary-foreground md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal className="mb-14 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">Depoimentos</p>
              <h2 className="text-4xl md:text-5xl">O que dizem as clientes</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {REVIEWS.map((r, i) => (
                <Reveal key={r.name} delay={i * 80}>
                  <figure className="h-full border border-primary-foreground/15 p-8 md:p-10">
                    <span className="font-serif text-5xl leading-none text-gold" aria-hidden>“</span>
                    <blockquote className="mt-2 font-serif text-xl italic leading-relaxed opacity-90">{r.text}</blockquote>
                    <figcaption className="mt-6 text-xs uppercase tracking-[0.3em] text-gold">{r.name}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Agendar */}
        <section id="agendar" className="scroll-mt-20 py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2">
            <Reveal>
              <Eyebrow>Agendamento</Eyebrow>
              <h2 className="text-4xl leading-tight md:text-5xl">Reserve seu horário em poucos passos.</h2>
              <p className="mt-6 text-lg font-light leading-relaxed text-muted-foreground">
                Preencha ao lado e sua mensagem chega pronta para a Beatriz confirmar o melhor horário para você.
              </p>
              <a href={contactLink(BOOK_MSG)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 border border-primary/25 px-6 py-3.5 text-xs uppercase tracking-[0.25em] hover:border-gold hover:text-gold">
                {hasWhatsApp() ? <MessageCircle className="h-4 w-4" aria-hidden /> : <Instagram className="h-4 w-4" aria-hidden />}
                {bookLabel}
              </a>
            </Reveal>
            <Reveal delay={100} className="bg-card p-8 shadow-soft md:p-12">
              <BookingForm />
            </Reveal>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-20 bg-secondary py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <Eyebrow>Visite-nos</Eyebrow>
              <h2 className="text-4xl md:text-5xl">Onde estamos</h2>
              <div className="mt-10 grid gap-8">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <MapPin className="mt-1 h-5 w-5 text-gold" aria-hidden />
                  <div>
                    <p className="leading-relaxed">{ADDRESS}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Próximo ao Shopping Difusora</p>
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs uppercase tracking-[0.25em] text-primary underline underline-offset-8 hover:text-gold">Como chegar</a>
                  </div>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <Phone className="mt-1 h-5 w-5 text-gold" aria-hidden />
                  <div>
                    <a href={PHONE_TEL} className="text-lg tracking-wide hover:text-gold">{PHONE_DISPLAY}</a>
                    <p className="mt-1 text-sm text-muted-foreground">WhatsApp e ligações</p>
                  </div>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <Clock className="mt-1 h-5 w-5 text-gold" aria-hidden />
                  <dl className="grid gap-2">
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex items-baseline justify-between gap-6 border-b border-border/70 pb-2 text-sm">
                        <dt>{h.day}</dt>
                        <dd className="text-right">
                          <span className={h.hours ? "" : "text-muted-foreground"}>{h.hours ?? "Fechado"}</span>
                          {h.note ? <span className="block text-xs text-muted-foreground">{h.note}</span> : null}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100} className="min-h-[380px] overflow-hidden shadow-soft">
              <iframe title="Mapa do estúdio Nails Flow" src={MAPS_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[380px] w-full border-0 grayscale-[30%]" />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-primary py-14 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-serif text-2xl">Beatriz Freitas</p>
            <p className="text-[10px] uppercase tracking-[0.45em] text-gold">Nails Flow · Unhas de alto padrão</p>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm opacity-80 hover:text-gold hover:opacity-100">
            <Instagram className="h-4 w-4" aria-hidden /> @{INSTAGRAM_HANDLE}
          </a>
          <p className="text-xs opacity-60">© {new Date().getFullYear()} Nails Flow · Caruaru-PE</p>
        </div>
      </footer>

      {/* Botão flutuante */}
      <a href={contactLink(BOOK_MSG)} target="_blank" rel="noopener noreferrer" aria-label={bookLabel} className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-accent-foreground shadow-soft transition hover:scale-105">
        {hasWhatsApp() ? <MessageCircle className="h-6 w-6" /> : <Instagram className="h-6 w-6" />}
      </a>
    </div>
  );
}
