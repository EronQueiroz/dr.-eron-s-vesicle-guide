import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, Check } from "lucide-react";
import portrait480 from "@/assets/dr-eron-portrait-480.webp.asset.json";
import portrait720 from "@/assets/dr-eron-portrait-720.webp.asset.json";
import portrait1200 from "@/assets/dr-eron-portrait-1200.webp.asset.json";
import tiposDeHernia from "@/assets/tipos-de-hernia-1400.webp.asset.json";
import tiposDeHerniaMobile from "@/assets/tipos-de-hernia-700.webp.asset.json";
import comoAHerniaSeForma from "@/assets/como-a-hernia-se-forma-1400.webp.asset.json";
import comoAHerniaSeFormaMobile from "@/assets/como-a-hernia-se-forma-700.webp.asset.json";
import diastaseComparativo from "@/assets/diastase-comparativo-1400.webp.asset.json";
import diastaseComparativoMobile from "@/assets/diastase-comparativo-700.webp.asset.json";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { GoogleRatingBadge, GoogleReviewsSection } from "@/components/google-reviews";
import {
  CheckList,
  ClosingSection,
  DoctorSection,
  H2,
  Hero,
  P,
  ResponsiveTable,
  Section,
  WaButton,
} from "@/components/specialty-page";
import { WA_AVALIACAO, WA_DIASTASE, trackWhatsApp } from "@/lib/hernia-config";
import { getGoogleReviews } from "@/lib/google-reviews.functions";
import { reviewsWithinDeadline } from "@/lib/reviews-loading";
import { useGoogleReviews } from "@/hooks/use-google-reviews";

const TITLE = "Hérnia e Diástase em Brasília: Avaliação e Cirurgia | Dr. Eron Queiroz";
const DESCRIPTION =
  "Caroço na virilha ou no umbigo, ou barriga que não volta depois da gestação? Entenda hérnia e diástase, quando operar e como é a recuperação. Dr. Eron Queiroz, Brasília-DF.";
const CANONICAL = "https://hernia.dreronqueiroz.com.br/";

const faq = [
  {
    q: "Hérnia some sozinha?",
    a: "Em adultos, não. A hérnia pode ficar estável por um tempo, mas não fecha sem cirurgia.",
  },
  {
    q: "Toda hérnia precisa de cirurgia?",
    a: "Não. Hérnias pequenas e sem sintomas podem ser acompanhadas em casos selecionados. A indicação depende do tipo, do tamanho, dos sintomas e da rotina de cada pessoa.",
  },
  {
    q: "Minha hérnia não dói. Posso deixar como está?",
    a: "Depende da avaliação. Algumas podem ser acompanhadas; outras têm indicação de cirurgia mesmo sem dor. O importante é que a decisão seja tomada com orientação, e não por adiamento.",
  },
  {
    q: "Cinta ou faixa resolve a hérnia?",
    a: "Não. Pode aliviar o desconforto por um período, mas não trata a hérnia nem impede que ela cresça.",
  },
  {
    q: "Posso fazer exercício com hérnia?",
    a: "Em muitos casos, sim, com adaptações. Atividades que aumentam muito a pressão no abdômen podem piorar o desconforto. A orientação é individual.",
  },
  {
    q: "A cirurgia de hérnia usa tela?",
    a: "Na maioria dos casos em adultos, sim. A tela reforça a parede abdominal e reduz a chance de a hérnia voltar.",
  },
  {
    q: "A cirurgia é feita por vídeo ou por robótica?",
    a: "Pode ser. A hérnia inguinal costuma ser operada por videolaparoscopia ou por robótica; hérnias umbilicais pequenas muitas vezes são operadas por via aberta. A técnica é escolhida caso a caso.",
  },
  {
    q: "A hérnia pode voltar depois da cirurgia?",
    a: "Pode, embora seja incomum. O risco é maior em hérnias grandes, em quem fuma, em quem tem excesso de peso e em quem faz esforço antes da liberação.",
  },
  {
    q: "Diástase é a mesma coisa que hérnia?",
    a: "Não. Na hérnia há uma abertura na musculatura por onde o conteúdo do abdômen passa. Na diástase os músculos se afastam, sem abertura. As duas podem aparecer juntas.",
  },
  {
    q: "Diástase melhora com exercício?",
    a: "O exercício orientado fortalece a musculatura, mas afastamentos maiores, ou com hérnia associada, em geral não fecham só com exercício.",
  },
  {
    q: "Dá para corrigir a diástase e fazer a cirurgia plástica no mesmo dia?",
    a: "Em casos selecionados, sim. O procedimento é feito em conjunto com a equipe de cirurgia plástica, com técnicas como MILA e MAMI, conforme a avaliação das duas equipes.",
  },
  {
    q: "Qual médico trata hérnia?",
    a: "O cirurgião geral e o cirurgião do aparelho digestivo avaliam e operam as hérnias da parede abdominal.",
  },
  {
    q: "Quanto tempo fico afastado do trabalho?",
    a: "Depende da atividade. Trabalho de escritório costuma ser retomado em uma a duas semanas; trabalho com esforço físico, mais adiante, conforme a liberação médica.",
  },
  {
    q: "Pessoas acima de 70 anos podem operar hérnia?",
    a: "A idade, sozinha, não impede a cirurgia. A indicação considera a saúde geral, os riscos e os benefícios esperados para cada paciente.",
  },
  {
    q: "O Dr. Eron atende por teleconsulta?",
    a: "Sim. A primeira orientação pode ser feita online, para pacientes de qualquer cidade. O exame físico presencial é necessário antes de definir a cirurgia.",
  },
  {
    q: "Onde o Dr. Eron atende?",
    a: "No Edifício Santos Dumont Medical Center, SHIS QI 1, Bloco B, Sala 010-7, Lago Sul, Brasília-DF. Os procedimentos são realizados em hospitais de referência de Brasília, como o Sírio-Libanês e o DF Star, entre outros.",
  },
  {
    q: "O atendimento é por convênio?",
    a: "A consulta é particular. Na cirurgia, o seu plano de saúde pode cobrir as despesas hospitalares, e os honorários da equipe cirúrgica são particulares. Emitimos relatório e recibo para você pedir o reembolso ao plano.",
  },
];

const physician = {
  "@type": "Physician",
  "@id": `${CANONICAL}#dr-eron-queiroz`,
  name: "Dr. Eron Barbosa de Queiroz",
  medicalSpecialty: "Cirurgia do Aparelho Digestivo",
  description: "Cirurgião do Aparelho Digestivo · CRM-DF 26024 · RQE 17127 e 17279",
  identifier: [{ "@type": "PropertyValue", propertyID: "CRM-DF", value: "26024" }],
  telephone: "+55-61-3546-6409",
  address: {
    "@type": "PostalAddress",
    streetAddress: "SHIS QI 1, Bloco B, Sala 010-7, Edifício Santos Dumont Medical Center",
    addressLocality: "Brasília",
    addressRegion: "DF",
    postalCode: "71605-170",
    addressCountry: "BR",
  },
  hospitalAffiliation: [
    { "@type": "Hospital", name: "Hospital Sírio-Libanês Brasília" },
    { "@type": "Hospital", name: "Hospital DF Star" },
  ],
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      about: [{ "@id": `${CANONICAL}#hernia` }, { "@id": `${CANONICAL}#diastase` }],
      author: { "@id": `${CANONICAL}#dr-eron-queiroz` },
    },
    physician,
    {
      "@type": "MedicalCondition",
      "@id": `${CANONICAL}#hernia`,
      name: "Hérnia da parede abdominal",
      signOrSymptom: [
        { "@type": "MedicalSymptom", name: "Caroço na virilha, no umbigo ou sobre uma cicatriz" },
        { "@type": "MedicalSymptom", name: "Volume que aumenta com o esforço" },
        { "@type": "MedicalSymptom", name: "Sensação de peso, pressão ou queimação no local" },
      ],
      possibleTreatment: [
        { "@type": "MedicalTherapy", name: "Acompanhamento em casos selecionados" },
        { "@type": "MedicalProcedure", name: "Correção cirúrgica da hérnia" },
      ],
    },
    {
      "@type": "MedicalCondition",
      "@id": `${CANONICAL}#diastase`,
      name: "Diástase dos retos abdominais",
      signOrSymptom: [
        { "@type": "MedicalSymptom", name: "Abaulamento alongado no meio da barriga" },
        { "@type": "MedicalSymptom", name: "Sensação de fraqueza no abdômen" },
      ],
      possibleTreatment: [
        { "@type": "MedicalProcedure", name: "Plicatura dos músculos retos abdominais" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/hernia")({
  loader: () => reviewsWithinDeadline(getGoogleReviews),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: CANONICAL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: CANONICAL },
      {
        rel: "preload",
        as: "image",
        href: portrait720.url,
        imagesrcset: `${portrait480.url} 480w, ${portrait720.url} 720w, ${portrait1200.url} 1200w`,
        imagesizes: "(min-width: 768px) 460px, 100vw",
        fetchPriority: "high",
      } as any,
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: HerniaPage,
  errorComponent: ({ error }) => (
    <div className="p-8 text-center text-sm text-muted-foreground">{error.message}</div>
  ),
  notFoundComponent: () => (
    <div className="p-8 text-center text-sm text-muted-foreground">Página não encontrada.</div>
  ),
});

function HerniaPage() {
  const data = useGoogleReviews(Route.useLoaderData());

  return (
    <>
      <WhatsAppFloat href={WA_AVALIACAO} pagina="hernia" preserveHref />
      <main className="pb-20">
        <Hero
          title="Hérnia e diástase abdominal em Brasília:"
          highlightedTitle="quando acompanhar e quando operar"
          text="Um caroço na virilha, no umbigo ou em cima de uma cicatriz, que aparece quando você faz força e some quando deita. Às vezes dói, às vezes só incomoda. Ou uma barriga que continua alta no meio, mesmo depois de emagrecer e treinar. Aqui você entende o que é hérnia, o que é diástase e como é tomada a decisão de tratar."
          whatsappHref={WA_AVALIACAO}
          onTrack={trackWhatsApp} preserveHref
          reviewsBadge={
            <>
              <GoogleRatingBadge data={data} />
              <p className="hero-rise hero-rise-5 mt-4 text-sm text-primary-foreground/70">
                Atendimento particular, com recibo para reembolso.
              </p>
            </>
          }
          highlights={[
            "Cirurgia robótica e videolaparoscópica",
            "Procedimentos em hospitais de referência de Brasília",
          ]}
        />

        {/* 2. O que é */}
        <Section tone="white">
          <H2>O que é uma hérnia da parede abdominal?</H2>
          <div className="mt-8 grid items-center gap-8 xl:grid-cols-2 xl:gap-10">
            <div className="min-w-0">
              <P className="mt-0 text-xl font-semibold text-primary">
                A hérnia acontece quando uma parte do conteúdo do abdômen, em geral gordura ou um trecho do intestino, passa por um ponto fraco da musculatura e forma um volume sob a pele.
              </P>
              <P>
                Esse ponto fraco pode existir desde o nascimento ou surgir ao longo da vida, com o esforço repetido, o ganho de peso, a gravidez, a tosse crônica ou uma cirurgia anterior.
              </P>
              <P>
                Em adultos, a hérnia não fecha sozinha. O que varia de pessoa para pessoa é o tamanho, a velocidade com que ela cresce e o quanto atrapalha a rotina. É isso que orienta a decisão de acompanhar ou de operar.
              </P>
            </div>
            <img
              src={comoAHerniaSeForma.url}
              srcSet={`${comoAHerniaSeFormaMobile.url} 700w, ${comoAHerniaSeForma.url} 1400w`}
              sizes="(min-width: 1280px) 540px, (min-width: 768px) 90vw, calc(100vw - 48px)"
              alt="Ilustração da parede abdominal íntegra e com hérnia"
              width={1400}
              height={929}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>
        </Section>

        {/* 3. Tipos */}
        <Section tone="cream">
          <H2>Quais são os tipos de hérnia?</H2>
          <img
            src={tiposDeHernia.url}
            srcSet={`${tiposDeHerniaMobile.url} 700w, ${tiposDeHernia.url} 1400w`}
            sizes="(min-width: 1024px) 896px, (min-width: 768px) 90vw, calc(100vw - 48px)"
            alt="Ilustração dos locais mais comuns de hérnia: epigástrica, umbilical e inguinal"
            width={1400}
            height={929}
            loading="lazy"
            decoding="async"
            className="mx-auto mt-8 h-auto w-full max-w-4xl rounded-2xl object-contain"
          />
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="text-xl">Hérnia inguinal</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                Aparece na virilha e é o tipo mais comum, principalmente em homens. O volume costuma aumentar ao ficar em pé, tossir ou fazer força, e pode descer em direção ao escroto.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="text-xl">Hérnia umbilical e epigástrica</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                A umbilical aparece no umbigo; a epigástrica, na linha entre o umbigo e o tórax. São frequentes depois de gestações e em quem ganhou peso.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="text-xl">Hérnia incisional</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                Surge em cima ou ao lado da cicatriz de uma cirurgia anterior, meses ou anos depois. Costuma crescer com o tempo e, em geral, pede um planejamento mais detalhado.
              </p>
            </article>
            <article className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
              <h3 className="text-xl">Diástase dos retos abdominais</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                Não é uma hérnia, mas costuma vir junto com a umbilical. É o afastamento dos dois músculos retos, no meio da barriga.{" "}
                <a href="#diastase" className="font-semibold text-primary underline underline-offset-4">
                  Tem uma seção só para ela mais abaixo.
                </a>
              </p>
            </article>
          </div>
          <div className="mt-6 rounded-2xl border-l-4 border-[var(--color-sage-strong)] bg-card p-6">
            <p className="text-lg leading-relaxed text-foreground/85">
              A hérnia de hiato é diferente. Ela fica dentro do tórax, não forma caroço e está ligada ao refluxo.{" "}
              <a
                href="https://refluxo.dreronqueiroz.com.br/"
                className="font-semibold text-primary underline underline-offset-4"
              >
                Veja a página sobre refluxo.
              </a>
            </p>
          </div>
        </Section>

        {/* 4. Sintomas */}
        <Section id="sintomas" tone="cool">
          <H2>Quais são os sintomas da hérnia?</H2>
          <P>
            O sinal mais comum é um volume que aparece com o esforço e diminui ou some ao deitar. Muita gente não sente dor nenhuma.
          </P>
          <div className="mt-8 rounded-2xl bg-card p-6 shadow-sm md:p-8">
            <h3 className="text-xl">Sintomas mais comuns:</h3>
            <CheckList
              items={[
                "Caroço na virilha, no umbigo ou sobre uma cicatriz",
                "Volume que aumenta ao tossir, levantar peso ou ficar muito tempo em pé",
                "Sensação de peso, pressão ou queimação no local",
                "Desconforto que piora no fim do dia e melhora ao deitar",
              ]}
            />
          </div>
          <div className="mt-6 rounded-2xl border-2 border-[var(--color-gold)] bg-[var(--color-warm)] p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-xl">
              <AlertCircle size={24} className="text-[var(--color-warm-foreground)]" aria-hidden="true" />
              Sinais de alerta — procure um pronto-socorro
            </h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 text-lg leading-relaxed text-foreground/85 sm:grid-cols-2">
              {[
                "Dor forte e repentina no local da hérnia",
                "Caroço que ficou duro e não volta mais para dentro",
                "Pele vermelha ou arroxeada sobre a hérnia",
                "Náusea e vômitos junto com a dor",
                "Barriga inchada, sem conseguir eliminar gases ou evacuar",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--color-warm-foreground)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <P>Esses sinais podem indicar que a hérnia ficou presa. Nessa situação, não espere pela consulta.</P>
          <div className="mt-8 [&>a]:w-full [&>a]:px-4 [&>a]:text-base [&_svg]:shrink-0 sm:[&>a]:w-auto sm:[&>a]:px-8 sm:[&>a]:text-lg">
            <WaButton href={WA_AVALIACAO} origem="secao_sintomas" onTrack={trackWhatsApp} preserveHref>
              Agendar avaliação
            </WaButton>
          </div>
        </Section>

        {/* 5. Bloco de destaque */}
        <section className="hero-navy relative overflow-hidden text-primary-foreground">
          <div className="mx-auto max-w-4xl px-6 py-16 md:py-24 lg:px-8">
            <span aria-hidden="true" className="sage-rule sage-rule-on-dark" />
            <h2 className="mt-6 text-center text-[1.75rem] leading-tight text-primary-foreground md:text-[2.25rem]">
              Minha hérnia não dói. Preciso me preocupar?
            </h2>
            <p className="mt-5 w-full text-center font-serif-display text-2xl leading-snug text-gold md:text-[1.75rem]">
              A dor é só uma parte da história. Não sentir dor não significa que a hérnia deva ser ignorada, e também não significa que precise operar com pressa.
            </p>
            <p className="mt-5 w-full text-lg leading-[1.75] text-primary-foreground/85">
              Algumas hérnias pequenas e sem sintomas podem ser acompanhadas com segurança, com retornos combinados. Outras têm indicação de cirurgia mesmo sem dor, por causa do tipo, do tamanho ou do risco de ficarem presas. Quem define isso é a avaliação, não a intensidade do incômodo.
            </p>
            <div className="mt-10 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-6 md:p-8">
              <h3 className="text-center text-xl text-primary-foreground">Você se reconhece?</h3>
              <ul className="mt-5 space-y-4">
                {[
                  "Empurra o caroço para dentro várias vezes ao dia",
                  "Deixou de fazer exercício ou de carregar peso por causa dele",
                  "Percebeu que ele está maior do que há um ano",
                  "Usa cinta ou faixa para conseguir trabalhar",
                  "Já foi orientado a operar e vem adiando",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-relaxed text-primary-foreground/90">
                    <Check size={22} className="mt-1 flex-shrink-0 text-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 w-full text-lg leading-[1.75] text-primary-foreground/85">
              A cinta pode aliviar o desconforto por um tempo, mas não trata a hérnia nem impede que ela cresça.
            </p>
            <div className="mt-8">
              <WaButton href={WA_AVALIACAO} origem="secao_dor" onTrack={trackWhatsApp} preserveHref>
                Agendar avaliação
              </WaButton>
            </div>
          </div>
        </section>

        {/* 6. Acompanhamento */}
        <Section tone="white">
          <H2>O que pode acontecer se a hérnia não for acompanhada?</H2>
          <P>
            A maioria das hérnias evolui devagar, e há tempo para decidir com calma. Acompanhar serve para perceber as mudanças antes que elas virem urgência.
          </P>
          <div className="mt-10 grid items-start gap-5 sm:grid-cols-2">
            {[
              ["Crescimento", "Hérnias tendem a aumentar com os anos. Quanto maior, mais trabalhosa costuma ser a correção."],
              ["Dor e limitação", "O desconforto pode passar a interferir no trabalho, no exercício e no sono."],
              ["Encarceramento", "O conteúdo fica preso e não volta mais para dentro do abdômen."],
              ["Estrangulamento", "A circulação do trecho preso fica comprometida. É uma urgência e exige cirurgia imediata."],
            ].map(([title, description], index) => (
              <article key={title} className="rounded-2xl border border-border p-6">
                <span className="numeral-display text-[2rem]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-foreground/85">{description}</p>
              </article>
            ))}
          </div>
          <P className="mx-auto mt-8 text-center">
            O objetivo é que a cirurgia, quando indicada, seja planejada e feita no melhor momento para o paciente, e não em uma emergência.
          </P>
        </Section>

        {/* 7. Diagnóstico */}
        <Section tone="cream">
          <H2>Como a hérnia é diagnosticada?</H2>
          <P>
            Na maioria dos casos, a consulta e o exame físico já definem o diagnóstico. Os exames de imagem entram quando há dúvida ou para planejar a cirurgia.
          </P>
          <ResponsiveTable
            headers={["Exame", "Para que serve"]}
            rows={[
              ["Exame físico", "Identifica o tipo, o tamanho e se a hérnia volta para dentro"],
              ["Ultrassom da parede abdominal ou da região inguinal", "Confirma hérnias pequenas ou difíceis de sentir"],
              ["Tomografia do abdômen", "Planeja a correção de hérnias grandes, incisionais ou que voltaram"],
            ]}
          />
        </Section>

        {/* 8. Tratamentos */}
        <Section tone="cool">
          <H2>Quais são os tratamentos?</H2>
          <P>
            Não existe remédio, exercício ou cinta que feche uma hérnia. As opções são acompanhar ou operar, e a escolha é individual.
          </P>
          <div className="mt-10 grid items-start gap-4 md:gap-6 lg:grid-cols-3">
            <article className="rounded-2xl border-t-4 border-[var(--color-sage-strong)] bg-card p-6 shadow-sm">
              <span className="numeral-display text-[2rem]">01</span>
              <h3 className="mt-2 text-xl">Acompanhamento</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                Para hérnias pequenas, com pouco ou nenhum sintoma, em casos selecionados. Envolve retornos periódicos e orientação sobre os sinais de alerta.
              </p>
            </article>
            <article className="rounded-2xl border-t-4 border-primary bg-card p-6 shadow-sm [&>ul]:mt-3">
              <span className="numeral-display text-[2rem]">02</span>
              <h3 className="mt-2 text-xl">Quando a cirurgia costuma ser indicada</h3>
              <CheckList
                items={[
                  "Dor ou desconforto que atrapalha a rotina",
                  "Hérnia que vem crescendo",
                  "Dificuldade para empurrar o volume de volta",
                  "Tipos com maior risco de ficarem presos",
                  "Hérnia incisional",
                ]}
              />
            </article>
            <article className="rounded-2xl border-t-4 border-[var(--color-gold)] bg-card p-6 shadow-sm">
              <span className="numeral-display text-[2rem]">03</span>
              <h3 className="mt-2 text-xl">Como é a cirurgia</h3>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                O cirurgião recoloca o conteúdo no lugar e reforça a parede abdominal. Na maior parte dos casos usa-se uma tela, que reduz a chance de a hérnia voltar.
              </p>
            </article>
          </div>
          <h3 className="mt-14 text-xl md:text-2xl">Comparativo de técnicas</h3>
          <ResponsiveTable
            headers={["Técnica", "Como é feita", "Para quem"]}
            rows={[
              ["Videolaparoscopia", "Pequenas incisões, com câmera e pinças", "Hérnias inguinais, inclusive dos dois lados, e casos selecionados de hérnia umbilical e incisional"],
              ["Cirurgia robótica", "O cirurgião comanda braços robóticos com visão em 3D ampliada", "Hérnias inguinais, incisionais e ventrais, conforme a avaliação de cada caso"],
              ["Cirurgia aberta", "Incisão sobre a hérnia", "Hérnias umbilicais pequenas e situações específicas"],
            ]}
          />
          <div className="mt-8 flex flex-col items-center gap-6 [&>p]:mt-0">
            <P className="text-center">
              A técnica é definida na consulta, a partir do tipo de hérnia, do tamanho, das cirurgias anteriores e da saúde geral de cada paciente.
            </P>
            <div className="w-full text-center [&>a]:w-full [&>a]:px-4 [&>a]:text-base [&_svg]:shrink-0 sm:w-auto sm:[&>a]:w-auto sm:[&>a]:px-8 sm:[&>a]:text-lg">
              <WaButton href={WA_AVALIACAO} origem="secao_tratamentos" onTrack={trackWhatsApp} preserveHref>
                Conversar sobre meu tratamento
              </WaButton>
            </div>
          </div>
        </Section>

        {/* 9. Diástase */}
        <Section id="diastase" tone="white">
          <H2>Diástase abdominal: o que é e como é tratada</H2>
          <P className="text-xl font-semibold text-primary">
            A diástase é o afastamento dos dois músculos retos do abdômen, que deixam de ficar lado a lado na linha do meio. É comum depois de gestações e de grandes variações de peso.
          </P>
          <P>
            Na diástase não existe um buraco na musculatura, como na hérnia. O tecido entre os dois músculos fica mais largo e mais fino, e a barriga projeta para a frente, principalmente ao levantar da cama ou ao fazer força. Muitas vezes ela aparece junto com uma hérnia umbilical.
          </P>
          <img
            src={diastaseComparativo.url}
            srcSet={`${diastaseComparativoMobile.url} 700w, ${diastaseComparativo.url} 1400w`}
            sizes="(min-width: 1024px) 896px, (min-width: 768px) 90vw, calc(100vw - 48px)"
            alt="Comparação entre músculos retos abdominais normais e com diástase"
            width={1400}
            height={929}
            loading="lazy"
            decoding="async"
            className="mx-auto mt-8 h-auto w-full max-w-4xl rounded-2xl object-contain"
          />
          <h3 className="mt-10 text-xl md:text-2xl">Sinais mais comuns:</h3>
          <CheckList
            items={[
              "Abaulamento alongado no meio da barriga ao levantar o tronco",
              "Barriga que continua projetada mesmo com peso controlado e exercício",
              "Sensação de fraqueza no abdômen",
              "Dor lombar e alteração de postura, em alguns casos",
              "Hérnia umbilical associada",
            ]}
          />
          <h3 className="mt-10 text-xl md:text-2xl">Como é feito o diagnóstico</h3>
          <P>
            O exame físico já mostra o afastamento. O ultrassom ou a tomografia medem a distância entre os músculos e mostram se existe hérnia junto.
          </P>
          <h3 className="mt-10 text-xl md:text-2xl">Toda diástase precisa de cirurgia?</h3>
          <P>
            Não. A cirurgia é considerada quando há sintomas, hérnia associada ou um afastamento que incomoda e limita a rotina. A indicação é definida na avaliação.
          </P>
          <h3 className="mt-10 text-xl md:text-2xl">Como é a cirurgia</h3>
          <P>
            O cirurgião aproxima os dois músculos com uma sutura, chamada plicatura, e corrige a hérnia no mesmo procedimento quando ela existe. Isso pode ser feito por vídeo ou por robótica, com incisões pequenas.
          </P>
          <h3 className="mt-10 text-xl md:text-2xl">Procedimento conjunto com a cirurgia plástica</h3>
          <P>
            Quando além da diástase há gordura localizada ou flacidez de pele, a correção pode ser feita em conjunto com a equipe de cirurgia plástica, em um único procedimento. O Dr. Eron cuida da parede abdominal (músculos e hérnias); o cirurgião plástico cuida do contorno e da pele.
          </P>
          <ResponsiveTable
            headers={["Técnica", "O que é", "Para quem costuma ser considerada"]}
            rows={[
              ["MILA (lipoabdominoplastia minimamente invasiva)", "Lipoaspiração, correção da diástase por vídeo ou robótica com incisões pequenas e retração da pele, sem a cicatriz longa da abdominoplastia tradicional", "Diástase com gordura localizada e pouca sobra de pele"],
              ["MAMI (miniabdominoplastia minimamente invasiva)", "Correção da diástase por via endoscópica, com retirada de pele pela parte baixa do abdômen quando necessário", "Diástase com alguma sobra de pele, em casos selecionados"],
              ["Abdominoplastia convencional", "Correção da diástase com retirada maior de pele", "Flacidez de pele mais importante"],
            ]}
          />
          <P>
            A indicação de cada técnica depende do exame, do peso, da qualidade da pele e do que a paciente espera do resultado. Ela é definida em conjunto pelas duas equipes, depois da avaliação.
          </P>
          <div className="mt-8 [&>a]:w-full [&>a]:px-4 [&>a]:text-base [&_svg]:shrink-0 sm:[&>a]:w-auto sm:[&>a]:px-8 sm:[&>a]:text-lg">
            <WaButton href={WA_DIASTASE} origem="secao_diastase" onTrack={trackWhatsApp} preserveHref>
              Agendar avaliação de diástase
            </WaButton>
          </div>
        </Section>

        {/* 10. Recuperação */}
        <Section tone="cream">
          <H2>Como é a recuperação da cirurgia de hérnia?</H2>
          <ol className="mt-10 space-y-0">
            {[
              ["Antes da cirurgia", "Avaliação pré-operatória, revisão dos medicamentos e escolha da data."],
              ["Internação", "Em muitos casos a alta acontece no mesmo dia ou no dia seguinte."],
              ["Primeiros dias", "Caminhar é estimulado desde o início. Algum desconforto no local é esperado e controlado com analgésicos."],
              ["Retorno à rotina", "Atividades leves e trabalho de escritório costumam ser retomados em uma a duas semanas."],
              ["Esforço físico", "Carregar peso e exercício intenso voltam de forma gradual, em geral depois de quatro a seis semanas, conforme a liberação médica."],
            ].map(([title, description], index, items) => (
              <li key={title} className="relative flex gap-5 pb-8">
                {index < items.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-12 w-[2px] bg-[var(--color-gold-soft)]" />
                )}
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary font-serif-display text-xl text-gold">
                  {index + 1}
                </span>
                <div className="pt-2">
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-1 text-lg leading-relaxed text-foreground/85">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-2xl border-l-4 border-[var(--color-sage-strong)] bg-card p-6 md:p-8">
            <h3 className="text-xl">Cuidado para quem tem mais de 65 anos</h3>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85">
              Para pacientes idosos, o planejamento considera a autonomia depois da alta, os medicamentos em uso e o equilíbrio entre riscos e benefícios para cada pessoa.
            </p>
          </div>
          <P>
            Nas cirurgias de diástase, e principalmente nas feitas em conjunto com a cirurgia plástica, a recuperação é mais longa e costuma incluir cinta e drenagem linfática, conforme a orientação das duas equipes.
          </P>
          <P className="mt-8 text-base italic text-muted-foreground">
            Os prazos são referências gerais. Cada recuperação depende do tipo de hérnia, da técnica e da saúde de cada paciente.
          </P>
          <div className="mt-8 [&>a]:w-full [&>a]:px-4 [&>a]:text-base [&_svg]:shrink-0 sm:[&>a]:w-auto sm:[&>a]:px-8 sm:[&>a]:text-lg">
            <WaButton href={WA_AVALIACAO} origem="secao_recuperacao" onTrack={trackWhatsApp} preserveHref>
              Agendar avaliação com o Dr. Eron
            </WaButton>
          </div>
        </Section>

        {/* 11. Sobre o Dr. Eron */}
        <DoctorSection
          intro="Dr. Eron Barbosa de Queiroz é cirurgião do aparelho digestivo em Brasília (CRM-DF 26024, RQE 17127 e 17279), com atuação em cirurgia de hérnias da parede abdominal, diástase, vesícula, refluxo e hérnia de hiato por videolaparoscopia e cirurgia robótica."
          hospitals="Atende no consultório do Lago Sul e realiza os procedimentos em hospitais de referência de Brasília, como o Sírio-Libanês e o DF Star, entre outros."
        />

        {/* 12. Avaliações */}
        <GoogleReviewsSection data={data} variant="specialty" />

        {/* 13. FAQ */}
        <Section tone="cream">
          <H2>Perguntas frequentes sobre hérnia e diástase</H2>
          <div className="mt-10">
            <FaqAccordion items={faq} />
          </div>
        </Section>

        {/* 13.5 — Como funciona o atendimento */}
        <Section tone="white">
          <H2>Como funciona o atendimento</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "1",
                t: "Consulta de avaliação",
                p: "O primeiro passo é sempre a consulta com o Dr. Eron, presencial no Lago Sul ou por teleconsulta. Nela ele examina o seu caso, analisa os exames e responde às suas dúvidas.",
              },
              {
                n: "2",
                t: "Indicação e planejamento",
                p: "Depois da avaliação, o Dr. Eron explica se a cirurgia é indicada, qual técnica faz sentido para você e em qual hospital ela pode ser realizada. O orçamento da cirurgia é feito nesta etapa, porque depende desses três pontos.",
              },
              {
                n: "3",
                t: "Cirurgia e acompanhamento",
                p: "As cirurgias são realizadas em hospitais de referência de Brasília, como o Sírio-Libanês e o DF Star, entre outros, com acompanhamento do Dr. Eron antes e depois do procedimento.",
              },
            ].map((step) => (
              <div key={step.n} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-serif-display text-xl text-gold">
                  {step.n}
                </span>
                <h3 className="mt-5 text-xl">{step.t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-foreground/85">{step.p}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 [&>a]:w-full [&>a]:px-4 [&>a]:text-base [&_svg]:shrink-0 sm:[&>a]:w-auto sm:[&>a]:px-8 sm:[&>a]:text-lg">
            <WaButton
              href={WA_AVALIACAO}
              origem="secao_como_funciona"
              onTrack={trackWhatsApp}
              preserveHref
            >
              Agendar consulta de avaliação
            </WaButton>
          </div>
        </Section>

        {/* 14. Fechamento */}
        <ClosingSection
          text="Cada hérnia e cada diástase tem um tamanho e um ritmo. Na consulta, o Dr. Eron examina, vê os exames que você já tem e explica com clareza se o caminho é acompanhar ou operar, e o que esperar da recuperação."
          whatsappHref={WA_AVALIACAO}
          onTrack={trackWhatsApp} preserveHref
        />
      </main>
    </>
  );
}
