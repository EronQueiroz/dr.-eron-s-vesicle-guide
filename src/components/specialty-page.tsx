import type { ReactNode } from "react";
import { Check, Instagram, MapPin, Phone } from "lucide-react";
import portrait480 from "@/assets/dr-eron-portrait-480.webp.asset.json";
import portrait720 from "@/assets/dr-eron-portrait-720.webp.asset.json";
import portrait1200 from "@/assets/dr-eron-portrait-1200.webp.asset.json";
import formal800 from "@/assets/dr-eron-formal-800.webp.asset.json";
import formal1200 from "@/assets/dr-eron-formal-1200.webp.asset.json";

const ADDRESS_FULL =
  "Edifício Santos Dumont Medical Center, SHIS QI 1, Bloco B, Sala 010-7, Lago Sul, Brasília-DF, CEP 71605-170";
const MAP_EMBED =
  "https://www.google.com/maps?q=Santos%20Dumont%20Medical%20Center%2C%20SHIS%20QI%201%20Bloco%20B%2C%20Lago%20Sul%2C%20Bras%C3%ADlia%20-%20DF%2C%2071605-170&output=embed";

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.484-1.32.13-.302.244-.917.244-1.234 0-.43-2.04-1.31-2.434-1.41zm-2.92 7.45a8.39 8.39 0 0 1-4.27-1.17l-3.06.97 1-3a8.45 8.45 0 1 1 6.33 3.2zm0-18.55a10.13 10.13 0 0 0-8.61 15.46L6 27.06l5.55-1.76A10.13 10.13 0 1 0 16.19 6.1z" />
    </svg>
  );
}

export function WaButton({
  href,
  origem,
  onTrack,
  children,
  variant = "solid",
  preserveHref = false,
}: {
  href: string;
  origem: string;
  onTrack: (origem: string) => void;
  children: ReactNode;
  variant?: "solid" | "outline";
  preserveHref?: boolean;
}) {
  const base =
    "gtag-whatsapp inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-bold transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const cls =
    variant === "solid"
      ? `${base} text-primary-foreground shadow-lg hover:shadow-xl focus-visible:ring-[var(--color-sage)]`
      : `${base} border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClickCapture={(event) => {
        if (preserveHref) event.currentTarget.href = href;
      }}
      onClick={() => onTrack(origem)}
      className={cls}
      style={
        variant === "solid"
          ? { background: "linear-gradient(180deg, var(--color-sage-strong), color-mix(in oklab, var(--color-sage-strong) 80%, black))" }
          : undefined
      }
    >
      <WaIcon />
      {children}
    </a>
  );
}

export function Section({
  id,
  tone = "white",
  children,
  className = "",
}: {
  id?: string;
  tone?: "white" | "cream" | "cool";
  children: ReactNode;
  className?: string;
}) {
  const bg = tone === "cream" ? "bg-muted" : tone === "cool" ? "bg-cool" : "bg-background";
  return (
    <section id={id} className={`section-organic scroll-mt-6 ${bg} ${className}`}>
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 lg:px-8">{children}</div>
    </section>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="sage-rule" />
      <h2 className="mt-6 text-[1.75rem] leading-tight md:text-[2.25rem]">{children}</h2>
    </>
  );
}

export function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`measure mt-5 text-lg leading-[1.75] text-foreground/85 ${className}`}>{children}</p>;
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-lg leading-relaxed text-foreground/85">
          <Check size={22} className="mt-1 flex-shrink-0 text-[var(--color-sage-strong)]" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function ResponsiveTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table className="mt-8 block w-full text-left md:table md:overflow-hidden md:rounded-2xl md:border md:border-border">
      <thead className="sr-only md:not-sr-only md:table-header-group md:bg-primary md:text-primary-foreground">
        <tr>
          {headers.map((h) => (
            <th key={h} scope="col" className="px-5 py-4 text-base font-bold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block space-y-4 md:table-row-group md:space-y-0">
        {rows.map((r) => (
          <tr
            key={r[0]}
            className="block rounded-2xl border border-border bg-card p-5 md:table-row md:rounded-none md:border-0 md:border-t md:p-0 md:even:bg-muted/60"
          >
            {r.map((c, i) => (
              <td key={i} className="block py-1 align-top text-lg leading-relaxed md:table-cell md:px-5 md:py-4">
                <span className="block text-sm font-bold uppercase tracking-wider text-[var(--color-sage-strong)] md:hidden">
                  {headers[i]}
                </span>
                <span className={i === 0 ? "font-bold text-primary" : "text-foreground/85"}>{c}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Hero({
  title,
  highlightedTitle,
  text,
  whatsappHref,
  onTrack,
  highlights,
  reviewsBadge,
  preserveHref = false,
}: {
  title: string;
  highlightedTitle: string;
  text: string;
  whatsappHref: string;
  onTrack: (origem: string) => void;
  highlights: string[];
  reviewsBadge?: ReactNode;
  preserveHref?: boolean;
}) {
  return (
    <section className="hero-navy relative isolate overflow-hidden text-primary-foreground">
      <div className="relative mx-auto grid min-h-[88vh] max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[1.25fr_1fr] md:gap-14 md:py-20 lg:px-8">
        <div>
          <p className="eyebrow eyebrow-on-dark hero-rise hero-rise-1 !text-[0.8125rem] !tracking-[0.22em]">
            Cirurgia do Aparelho Digestivo em Brasília
          </p>
          <h1 className="font-serif-display hero-rise hero-rise-2 mt-6 text-[2rem] leading-[1.15] text-primary-foreground sm:text-[2.375rem] lg:text-[2.875rem]">
            {title}{" "}
            <span className="italic text-gold">{highlightedTitle}</span>
          </h1>
          <p className="measure hero-rise hero-rise-3 mt-6 text-lg leading-[1.7] text-primary-foreground/90 md:text-xl">
            {text}
          </p>
          <div className="hero-rise hero-rise-4 mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <WaButton href={whatsappHref} origem="hero" onTrack={onTrack} preserveHref={preserveHref}>
              Agendar avaliação pelo WhatsApp
            </WaButton>
            <a
              href="#sintomas"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full border-2 border-primary-foreground/40 px-8 py-4 text-lg font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            >
              Entender os sintomas
            </a>
          </div>
          {reviewsBadge}
          <p className="hero-rise hero-rise-5 mt-8 text-base leading-relaxed text-primary-foreground/75">
            Dr. Eron Barbosa de Queiroz · Cirurgião do Aparelho Digestivo · CRM-DF 26024 · RQE 17127 e 17279 · Lago Sul, Brasília
          </p>
          <ul className="hero-rise hero-rise-5 mt-6 flex flex-col gap-3 sm:flex-row sm:gap-6">
            {highlights.map((t) => (
              <li key={t} className="flex items-center gap-2 text-base font-semibold text-primary-foreground/90">
                <span aria-hidden="true" className="text-gold">◆</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-rise hero-rise-image relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="portrait-treatment relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem]">
            <img
              src={portrait720.url}
              srcSet={`${portrait480.url} 480w, ${portrait720.url} 720w, ${portrait1200.url} 1200w`}
              sizes="(min-width: 768px) 460px, 100vw"
              alt="Retrato profissional do Dr. Eron Queiroz, cirurgião do aparelho digestivo em Brasília"
              width={896}
              height={1152}
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 20%", transform: "scale(1.22)", transformOrigin: "50% 20%" }}
            />
            <span aria-hidden="true" className="portrait-tint" />
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-3 left-8 right-8 h-[2px] rounded-full"
            style={{ background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}

export function DoctorSection({ intro, hospitals }: { intro: string; hospitals: string }) {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 lg:px-8 [@media(min-width:768px)_and_(min-height:600px)]:grid-cols-[0.8fr_1.2fr]">
        <div className="mx-auto w-full max-w-sm">
          <div className="[@media(min-width:768px)_and_(min-height:600px)]:sticky [@media(min-width:768px)_and_(min-height:600px)]:top-8">
            <img
              src={formal800.url}
              srcSet={`${formal800.url} 800w, ${formal1200.url} 1200w`}
              sizes="(min-width: 768px) 380px, 90vw"
              alt="Dr. Eron Barbosa de Queiroz, cirurgião do aparelho digestivo em Brasília"
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="portrait-treatment aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
        <div>
          <H2>Quem é o Dr. Eron Queiroz?</H2>
          <P className="font-semibold text-primary">{intro}</P>
          <P>
            Formado em Medicina pela Universidade Federal de Goiás, fez residência em Cirurgia Geral no Hospital Lúcio Rebelo e em Cirurgia do Aparelho Digestivo no Hospital das Clínicas da UFG. Tem MBA em Gestão em Saúde pela Fundação Getulio Vargas e é membro do Colégio Brasileiro de Cirurgia Digestiva, da Associação Brasileira de Câncer Gástrico e da Associação Latino-Americana de Câncer Gástrico.
          </P>
          <P>{hospitals}</P>
          <P>
            O Dr. Eron integra o Grupo Lívere, uma equipe de cirurgiões do aparelho digestivo em que cada caso é conduzido por profissionais com experiência específica naquela área.
          </P>
          <div className="mt-8 rounded-2xl bg-cool p-6">
            <h3 className="text-xl">Atendimento a pacientes internacionais</h3>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85">
              Pacientes de embaixadas, organismos internacionais e com seguros internacionais são atendidos em Brasília: Cigna no Hospital DF Star e no Sírio-Libanês, Allianz no Sírio-Libanês e no Hospital Brasília.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClosingSection({
  text,
  whatsappHref,
  onTrack,
  reviewInfo = null,
  preserveHref = false,
}: {
  text: string;
  whatsappHref: string;
  onTrack: (origem: string) => void;
  reviewInfo?: { date: string } | null;
  preserveHref?: boolean;
}) {
  return (
    <section className="hero-navy text-primary-foreground">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center md:py-24 lg:px-8">
        <span aria-hidden="true" className="sage-rule sage-rule-on-dark mx-auto" />
        <h2 className="mt-6 text-[1.75rem] leading-tight text-primary-foreground md:text-[2.5rem]">
          Uma avaliação para entender o seu caso
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.75] text-primary-foreground/85">{text}</p>
        <div className="mt-10">
          <WaButton href={whatsappHref} origem="cta_final" onTrack={onTrack} preserveHref={preserveHref}>
            Agendar avaliação pelo WhatsApp
          </WaButton>
        </div>
        <ul className="mx-auto mt-10 max-w-2xl space-y-3 text-left text-lg text-primary-foreground/85">
          <li className="flex gap-3">
            <MapPin size={22} className="mt-1 flex-shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
            <span>Consultório: {ADDRESS_FULL}</span>
          </li>
          <li className="flex gap-3">
            <Phone size={22} className="mt-1 flex-shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
            <span>
              Telefone: <a href="tel:+556135466409" className="underline underline-offset-4">(61) 3546-6409</a>
            </span>
          </li>
          <li className="flex gap-3">
            <Check size={22} className="mt-1 flex-shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
            <span>Atendimento presencial e online</span>
          </li>
        </ul>
        <div className="mt-10 overflow-hidden rounded-2xl border border-primary-foreground/15">
          <iframe
            src={MAP_EMBED}
            title="Mapa do consultório do Dr. Eron Queiroz no Santos Dumont Medical Center, Lago Sul, Brasília"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[320px] w-full border-0"
          />
        </div>
      </div>
      <footer className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-4xl space-y-3 px-6 py-10 text-center text-base text-primary-foreground/70 lg:px-8">
          <p className="font-semibold text-primary-foreground/90">
            Dr. Eron Barbosa de Queiroz · Cirurgião do Aparelho Digestivo · CRM-DF 26024 · RQE 17127 e 17279
          </p>
          <p>
            Conteúdo de caráter informativo e educativo. Não substitui a consulta médica, o diagnóstico ou a indicação de tratamento, que são sempre individuais.
          </p>
          {reviewInfo && (
            <p>Conteúdo revisado por Dr. Eron Barbosa de Queiroz. Última atualização: {reviewInfo.date}.</p>
          )}
          <p>
            <a
              href="https://www.instagram.com/dreronqueiroz/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram do Dr. Eron Queiroz"
              className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
            >
              <Instagram size={18} aria-hidden="true" /> @dreronqueiroz
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
