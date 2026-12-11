import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Clock,
  ShieldCheck,
  ClipboardList,
  Users,
  MapPin,
  Mail,
  Phone,
  Instagram,
} from "lucide-react";
import portrait480 from "@/assets/dr-eron-portrait-480.webp.asset.json";
import portrait720 from "@/assets/dr-eron-portrait-720.webp.asset.json";
import portrait1200 from "@/assets/dr-eron-portrait-1200.webp.asset.json";
import formal800 from "@/assets/dr-eron-formal-800.webp.asset.json";
import formal1200 from "@/assets/dr-eron-formal-1200.webp.asset.json";
import livereLogoLight200 from "@/assets/livere-logo-light-200.webp.asset.json";
import livereLogoLight400 from "@/assets/livere-logo-light-400.webp.asset.json";
import ogCover from "@/assets/og-cover.jpg";
import { ReadingProgress } from "@/components/ReadingProgress";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { YouTubeFacade } from "@/components/YouTubeFacade";
import { OrganicBg } from "@/components/OrganicBg";
import { GoogleRatingBadge, GoogleReviewsSection } from "@/components/google-reviews";
import { WaButton } from "@/components/specialty-page";
import { getGoogleReviews, type GooglePlacesData } from "@/lib/google-reviews.functions";
import { reviewsWithinDeadline } from "@/lib/reviews-loading";
import { useGoogleReviews } from "@/hooks/use-google-reviews";

const SITE_URL = "https://vesicula.dreronqueiroz.com.br";
const PAGE_TITLE = "Cirurgia de Vesícula em Brasília | Dr. Eron Queiroz";
const PAGE_DESCRIPTION =
  "Cirurgia de vesícula em Brasília. Avaliação criteriosa, técnica minimamente invasiva e acompanhamento completo, do diagnóstico à recuperação. Dr. Eron Queiroz.";

export const Route = createFileRoute("/")({
  component: Index,
  loader: () => reviewsWithinDeadline(getGoogleReviews),
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}${ogCover}` },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}${ogCover}` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      {
        rel: "preload",
        as: "image",
        href: portrait720.url,
        imagesrcset: `${portrait480.url} 480w, ${portrait720.url} 720w, ${portrait1200.url} 1200w`,
        imagesizes: "(min-width: 768px) 500px, 100vw",
        fetchPriority: "high",
      } as any,
    ],
  }),
  errorComponent: ({ error }) => (
    <div className="p-8 text-center text-sm text-muted-foreground">{error.message}</div>
  ),
  notFoundComponent: () => (
    <div className="p-8 text-center text-sm text-muted-foreground">Página não encontrada.</div>
  ),
});

const WHATSAPP_URL =
  "https://wa.me/556135466409?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20cirurgia%20de%20ves%C3%ADcula%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Santos%20Dumont%20Medical%20Center%20Bloco%20B%20Sala%2010-7%20Lago%20Sul%20Bras%C3%ADlia";

const faqItems = [
  {
    q: "Preciso operar mesmo se não estou sentindo nada?",
    a: "A avaliação é sempre individualizada. Mesmo pacientes sem sintomas são orientados a consultar um cirurgião do aparelho digestivo para entender o caso em profundidade — tamanho e localização das pedras, histórico clínico, idade e fatores de risco influenciam na decisão. A consulta serve justamente para que você entenda suas opções com clareza e participe da decisão de forma informada.",
  },
  {
    q: "A cirurgia por vídeo é segura para idosos?",
    a: "Sim, desde que haja avaliação pré-operatória adequada. A colecistectomia videolaparoscópica é preferível à cirurgia aberta mesmo em pacientes idosos por causar menos trauma cirúrgico e permitir recuperação mais rápida. Estudos científicos recentes, incluindo meta-análises publicadas em periódicos internacionais, demonstram que a cirurgia eletiva planejada em idosos com risco controlado apresenta taxas de complicação substancialmente menores do que a cirurgia de urgência realizada após uma complicação como colecistite aguda.",
  },
  {
    q: "Quanto tempo dura a internação para colecistectomia?",
    a: "A internação dura em média 12 a 24 horas. A maioria dos pacientes recebe alta no mesmo dia da cirurgia ou na manhã seguinte, dependendo da evolução clínica imediata, resposta anestésica e aceitação da dieta.",
  },
  {
    q: "Quando posso voltar ao trabalho depois da cirurgia de vesícula?",
    a: "Para trabalhos de escritório ou atividades sedentárias, o retorno ocorre entre 5 e 10 dias após a cirurgia. Para atividades físicas ou trabalhos que exijam esforço, o prazo é de 3 a 4 semanas. O retorno é sempre avaliado individualmente na consulta de retorno.",
  },
  {
    q: "Vou sentir muita dor depois da cirurgia?",
    a: "Desconforto moderado nas primeiras 24 a 48 horas é esperado e controlado com analgesia oral. A maioria dos pacientes descreve o pós-operatório como mais tranquilo do que imaginava. Dor intensa, persistente ou de características atípicas deve ser comunicada imediatamente ao cirurgião.",
  },
  {
    q: "Posso fazer a avaliação sem me comprometer a operar?",
    a: "Sim. A consulta de avaliação serve exatamente para entender seu caso com profundidade e discutir opções — inclusive a possibilidade de acompanhamento clínico em vez de cirurgia imediata, quando apropriado. Não há nenhum compromisso cirúrgico numa primeira consulta.",
  },
  {
    q: "Em qual hospital a cirurgia é realizada em Brasília?",
    a: "O Dr. Eron Queiroz realiza os procedimentos em hospitais de referência de Brasília/DF com estrutura cirúrgica de alto padrão. A definição do hospital ocorre durante a consulta, considerando perfil do paciente, complexidade do caso e preferências individuais.",
  },
  {
    q: "O atendimento é por convênio?",
    a: "A consulta é particular. Na cirurgia, o seu plano de saúde pode cobrir as despesas hospitalares, e os honorários da equipe cirúrgica são particulares. Emitimos relatório e recibo para você pedir o reembolso ao plano.",
  },
  {
    q: "Qual a diferença de fazer particular em relação ao convênio?",
    a: "No atendimento particular, o paciente tem consulta com tempo dedicado (geralmente 40 a 60 minutos), planejamento cirúrgico personalizado, contato direto com o cirurgião em todas as etapas do processo e acompanhamento pós-operatório incluído. A escolha do hospital, da equipe anestésica e do instrumental cirúrgico é feita com critério individual.",
  },
  {
    q: "Posso comer normalmente depois de retirar a vesícula?",
    a: "Na maioria dos casos, sim, após um período inicial de adaptação. Nas primeiras semanas, recomenda-se dieta com moderação de gorduras. A grande maioria dos pacientes volta a se alimentar normalmente após 1 a 2 meses, sem restrições significativas.",
  },
  {
    q: "O que acontece se eu adiar a cirurgia indicada?",
    a: "Em casos com sintomas recorrentes, adiar a cirurgia aumenta o risco de complicações como colecistite aguda, pancreatite biliar, coledocolitíase ou obstrução das vias biliares — situações que exigem cirurgia de urgência, com maior risco cirúrgico e recuperação mais prolongada.",
  },
  {
    q: "A cirurgia deixa marcas visíveis?",
    a: "As incisões da videolaparoscopia têm entre 5 e 10mm e são estrategicamente posicionadas. Após cicatrização completa (6 a 12 meses), tendem a ficar discretas e na maioria dos casos dificilmente perceptíveis à distância.",
  },
  {
    q: "Preciso tomar algum cuidado especial antes de marcar a cirurgia?",
    a: "Sim. É importante trazer todos os exames prévios (especialmente ultrassom de abdome), lista de medicações em uso, histórico de cirurgias anteriores e, se possível, estar acompanhado de um familiar na consulta de avaliação — especialmente pacientes idosos.",
  },
];

const recoveryTimeline = [
  {
    when: "Dia 1–2",
    text: "Repouso em casa. Alimentação leve nas primeiras refeições. Leve desconforto abdominal esperado, controlado com analgesia oral. Evitar esforço físico. Cuidados com curativos conforme orientação.",
  },
  {
    when: "Dia 3–5",
    text: "Retorno gradual às atividades cotidianas leves como caminhadas curtas, atividades domésticas simples. A maioria dos pacientes relata melhora significativa do desconforto.",
  },
  {
    when: "Dia 7–10",
    text: "Consulta de retorno para avaliação das incisões, resultado do exame anatomopatológico da peça cirúrgica e orientações de progressão alimentar e de atividade.",
  },
  {
    when: "Dia 15–21",
    text: "Liberação progressiva para atividades normais. Alimentação sem restrições significativas na maioria dos casos, com recomendação de moderação em alimentos muito gordurosos nas primeiras semanas.",
  },
  {
    when: "Dia 30",
    text: "Avaliação final. Orientações sobre atividade física, incluindo exercícios de maior intensidade. A maioria dos pacientes já está plenamente recuperada nesse ponto.",
  },
];

function Index() {
  const data = useGoogleReviews(Route.useLoaderData());

  return (
    <>
      <ReadingProgress />
      <WhatsAppFloat />

      <main className="bg-background text-foreground">
        {/* SEÇÃO 1 — HERO editorial (navy profundo, tipografia serifada, dourado discreto) */}
        <HeroSection data={data} />

        {/* SEÇÃO VÍDEO */}
        <section className="bg-background">
          <Reveal className="mx-auto max-w-4xl px-6 py-16 lg:px-8 md:py-20">
            <p className="eyebrow">Em vídeo</p>
            <span className="sage-rule mt-3" />
            <h2 className="mt-5 text-3xl font-extrabold text-primary sm:text-[2rem]">
              As dúvidas mais comuns sobre cirurgia de vesícula, respondidas pelo Dr. Eron
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-[1.0625rem]">
              Em quatro minutos: por que a vesícula é retirada por inteiro, como o corpo se adapta sem ela, como é a técnica minimamente invasiva e por que operar no momento certo, de forma eletiva, torna o procedimento mais seguro.
            </p>
            <div className="mt-8">
              <YouTubeFacade
                videoId="CBFp67JD8KY"
                title="Cirurgia de vesícula biliar"
                signature="Dr. Eron Queiroz · Cirurgião do Aparelho Digestivo"
                ariaLabel="Assistir ao vídeo sobre cirurgia de vesícula"
              />
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO 2 — RESUMO 30s */}
        <section className="bg-muted">
          <Reveal className="mx-auto max-w-4xl px-6 py-16 lg:px-8 md:py-20">
            <div
              className="rounded-2xl border border-border bg-background px-6 py-9 shadow-sm sm:px-10 sm:py-11"
              style={{ borderLeft: "4px solid var(--color-sage-strong)" }}
            >
              <p className="eyebrow">Resumo em 30 segundos</p>
              <h2 className="mt-3 text-2xl font-extrabold text-primary sm:text-[1.75rem]">
                Informação essencial sobre cirurgia de vesícula
              </h2>
              <p className="mt-5 text-base leading-relaxed text-foreground/85 sm:text-[1.0625rem]">
                Antes de qualquer decisão cirúrgica, é importante entender o que está acontecendo. Os pontos abaixo resumem o que você precisa saber.
              </p>
              <ul className="mt-8 space-y-4 text-base leading-relaxed text-foreground/90">
                {[
                  "A colelitíase (pedra na vesícula) afeta entre 10 e 20% da população adulta, com prevalência maior em mulheres; no Brasil, estudos apontam prevalência geral próxima de 9% na população assistida no SUS.",
                  "A indicação cirúrgica depende da avaliação individual de cada caso — sintomas, características das pedras, idade, condição clínica e preferência informada do paciente são considerados antes de qualquer decisão.",
                  "A colecistectomia videolaparoscópica é o padrão-ouro mundial para tratamento cirúrgico de patologias benignas da vesícula biliar desde os anos 1990.",
                  "A cirurgia minimamente invasiva tem duração média de 40 a 60 minutos em casos eletivos não complicados, com alta hospitalar em geral em até 24 horas.",
                  "Pacientes idosos podem e frequentemente devem ser operados — estudos mostram que a cirurgia eletiva bem planejada apresenta riscos substancialmente menores que a cirurgia de urgência.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--color-sage-strong)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO 3 — O que é a vesícula */}
        <section className="section-organic bg-background">
          <OrganicBg
            variant="sage"
            opacity={0.05}
            shape="blob"
            className="-right-32 -top-24 h-[520px] w-[520px]"
          />
          <OrganicBg
            variant="gold"
            opacity={0.04}
            shape="ring"
            className="-left-40 bottom-0 h-[420px] w-[420px]"
          />
          <Reveal className="relative mx-auto max-w-3xl px-6 py-20 lg:px-8 md:py-28">
            <p className="eyebrow mb-4">Saúde digestiva</p>
            <span className="sage-rule mb-6" aria-hidden="true" />
            <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
              Entendendo a vesícula biliar: função, pedras e quando o problema aparece
            </h2>
            <div className="measure mt-10 space-y-6 text-base leading-[1.8] text-foreground/85 md:text-lg">
              <p>
                A vesícula biliar é um pequeno órgão em formato de pera localizado abaixo do fígado, com capacidade de armazenar entre 30 e 60 ml de bile, líquido produzido pelo fígado que auxilia na digestão de gorduras. Durante as refeições, a vesícula se contrai e libera bile no intestino delgado. Na maioria do tempo, ela funciona silenciosamente.
              </p>
              <p>
                A colelitíase, nome técnico para pedras na vesícula, ocorre quando substâncias presentes na bile, principalmente colesterol e sais de cálcio, se solidificam e formam cálculos. Fatores de risco incluem sexo feminino (prevalência 2 a 3 vezes maior que em homens), idade acima de 40 anos, obesidade, gravidez, jejum prolongado, perda rápida de peso, diabetes e histórico familiar. Estudos epidemiológicos apontam prevalência entre 10 e 20% da população adulta em países ocidentais, sendo a maioria dos casos assintomática. No Brasil, a colelitíase é a doença cirúrgica abdominal mais comum em idosos, com cerca de 60 mil internações anuais registradas no Sistema Único de Saúde.
              </p>
              <blockquote className="pull-quote my-8">
                Pedras na vesícula podem permanecer assintomáticas por anos — e subitamente causar uma crise aguda, uma obstrução de via biliar ou uma pancreatite biliar.
              </blockquote>
              <p>
                O ponto crítico é que pedras na vesícula podem permanecer assintomáticas por anos — e subitamente causar uma crise aguda, uma obstrução de via biliar ou uma pancreatite biliar. Quando essas complicações ocorrem, o tratamento geralmente exige cirurgia de urgência, com recuperação mais prolongada. Por isso, mesmo em casos assintomáticos, a avaliação com um cirurgião do aparelho digestivo é recomendada para discutir o melhor momento e a melhor abordagem — que são sempre individualizados.
              </p>
            </div>
            <p className="mt-12 border-t border-border pt-6 text-xs italic text-muted-foreground">
              Informação revisada pelo Dr. Eron Queiroz, CRM-DF 26024. Última atualização: abril de 2026.
            </p>
          </Reveal>
        </section>

        {/* SEÇÃO 4 — Quando operar */}
        <section className="bg-muted">
          <Reveal className="mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
            <div className="max-w-3xl">
              <p className="eyebrow mb-4">Fique atento</p>
              <span className="sage-rule mb-6" aria-hidden="true" />
              <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
                Quando buscar avaliação cirúrgica
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
              <article
                className="hover-lift rounded-2xl border border-[var(--color-warm-foreground)]/15 p-7 shadow-sm sm:p-8"
                style={{ backgroundColor: "#FFF4E6" }}
              >
                <div className="flex items-center gap-3 text-[var(--color-warm-foreground)]">
                  <AlertTriangle size={22} aria-hidden="true" />
                  <h3 className="text-xl font-extrabold sm:text-[1.35rem]">
                    Situações que pedem avaliação urgente
                  </h3>
                </div>
                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-foreground/85">
                  {[
                    "Febre acima de 38 °C acompanhada de dor abdominal intensa",
                    "Pele ou olhos amarelados (icterícia) — pode indicar obstrução de via biliar",
                    "Dor intensa e contínua no quadrante superior direito do abdome que não cede",
                    "Náuseas e vômitos repetidos numa mesma crise",
                    "Sinais de pancreatite biliar (dor irradiando para as costas)",
                  ].map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-warm-foreground)]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article
                className="hover-lift rounded-2xl border border-[var(--color-cool-foreground)]/15 p-7 shadow-sm sm:p-8"
                style={{ backgroundColor: "#E6F1FB" }}
              >
                <div className="flex items-center gap-3 text-[var(--color-cool-foreground)]">
                  <Clock size={22} aria-hidden="true" />
                  <h3 className="text-xl font-extrabold sm:text-[1.35rem]">
                    Situações que merecem avaliação com cirurgião
                  </h3>
                </div>
                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-foreground/85">
                  {[
                    "Diagnóstico de pedra na vesícula em exame de rotina",
                    "Episódios de cólica biliar ou dor pós-refeição",
                    "Dúvida sobre conduta diante de diagnóstico recebido de outro profissional",
                    "Pólipos ou alterações em vesícula identificados em ultrassom",
                    "Desejo de entender melhor o caso e discutir as opções disponíveis",
                  ].map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-cool-foreground)]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <p className="measure-wide mt-12 text-base leading-relaxed text-muted-foreground md:text-lg">
              A decisão sobre operar ou acompanhar clinicamente é individualizada — depende de uma avaliação completa que considera seus sintomas, seus exames, seu histórico clínico, sua idade e suas preferências. Essa conversa acontece na consulta, com tempo adequado e explicação clara das opções.
            </p>
          </Reveal>
        </section>

        {/* Convite intermediário */}
        <section className="bg-background">
          <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8 md:py-16">
            <div className="rounded-2xl border border-border bg-muted p-7 text-center shadow-sm sm:p-9">
              <p className="text-[15px] leading-relaxed text-foreground/85 md:text-base">
                Se você se identificou com alguma dessas situações, vale conversar sobre o seu caso. A primeira consulta serve para entender — não há compromisso cirúrgico.
              </p>
              <a
                href="https://wa.me/556135466409?text=Ol%C3%A1%2C%20vim%20pela%20p%C3%A1gina%20de%20cirurgia%20de%20ves%C3%ADcula%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({ event: "whatsapp_click", origem: "convite_intermediario" });
                  }
                }}
                className="mt-6 inline-flex items-center justify-center rounded-full border-2 border-primary bg-transparent px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* SEÇÃO 5 — Como é a cirurgia */}
        <section className="section-organic bg-muted">
          <OrganicBg
            variant="blue"
            opacity={0.045}
            shape="wave"
            className="-left-24 top-10 h-[560px] w-[820px]"
          />
          <Reveal className="relative mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
            <div className="max-w-3xl">
              <p className="eyebrow mb-4">Procedimento</p>
              <span className="sage-rule mb-6" aria-hidden="true" />
              <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
                Colecistectomia videolaparoscópica: o que acontece em cada etapa
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                A colecistectomia videolaparoscópica foi introduzida no final da década de 1980 e se consolidou como padrão-ouro mundial para tratamento de patologias benignas da vesícula biliar a partir dos anos 1990.
              </p>
            </div>

            <ol className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
              {[
                {
                  label: "Antes",
                  text: "Avaliação clínica detalhada com análise de exames laboratoriais (hemograma, coagulograma, função hepática) e de imagem (ultrassom de abdome, eventualmente colangiorressonância). Orientação sobre jejum pré-operatório (8 horas), suspensão ou ajuste de medicações em uso (especialmente anticoagulantes) e avaliação anestésica quando indicado.",
                },
                {
                  label: "Durante",
                  text: "São realizadas 3 a 4 incisões de 5 a 10 mm no abdome. Uma microcâmera é introduzida permitindo visualização ampliada da cavidade abdominal. A vesícula é cuidadosamente dissecada e removida. Duração média: 40 a 60 minutos em casos eletivos não complicados. Anestesia geral conduzida por equipe de anestesiologistas especializados.",
                },
                {
                  label: "Depois",
                  text: "Alta hospitalar no mesmo dia ou em até 24 horas na maioria dos casos. Retorno às atividades leves em 5 a 7 dias. Consulta de retorno para acompanhamento. Cicatrizes pequenas que tendem a ficar imperceptíveis após alguns meses.",
                },
              ].map((step, i) => (
                <li
                  key={step.label}
                  className="hover-lift rounded-2xl border border-border bg-background p-8 shadow-sm sm:p-9"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="numeral-display" aria-hidden="true">0{i + 1}</span>
                    <h3 className="text-xl font-extrabold text-primary">
                      {step.label}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-5 block h-px w-10 bg-[var(--color-gold)]/60"
                  />
                  <p className="mt-5 text-[15px] leading-[1.75] text-foreground/80">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-14 border-t border-border pt-6 text-xs italic text-muted-foreground">
              Informação revisada pelo Dr. Eron Queiroz, CRM-DF 26024.
            </p>
          </Reveal>
        </section>

        {/* Minilaparoscopia */}
        <section className="bg-background">
          <Reveal className="mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
            <div className="max-w-3xl">
              <span className="sage-rule mb-6" aria-hidden="true" />
              <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
                Minilaparoscopia: a mesma cirurgia, com incisões ainda menores
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                A minilaparoscopia é uma variação da cirurgia por vídeo que utiliza instrumentos de menor calibre do que os da laparoscopia convencional. Com isso, algumas das incisões podem ser menores.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Ela não é indicada para todos os casos. A escolha da técnica depende das condições clínicas de cada paciente, das características da doença e de aspectos técnicos do procedimento.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Na consulta, o Dr. Eron Queiroz avalia os exames e o histórico, explica quais técnicas se aplicam ao seu caso e esclarece as dúvidas sobre a cirurgia, as incisões e a recuperação.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <WaButton
                  href={WHATSAPP_URL}
                  origem="minilaparoscopia"
                  onTrack={(origem) => {
                    if (typeof window !== "undefined") {
                      window.dataLayer = window.dataLayer || [];
                      window.dataLayer.push({ event: "whatsapp_click", origem });
                    }
                  }}
                >
                  Agendar avaliação pelo WhatsApp
                </WaButton>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO 6 — Idosos (bloco azul marinho — mesma identidade da página atual) */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8 md:py-28">
            <div className="text-center">
              <p className="eyebrow eyebrow-on-dark mb-5">Cuidado especializado</p>
              <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-primary-foreground md:text-[2.5rem]">
                Cirurgia de vesícula em pacientes idosos: o que muda na avaliação e no cuidado
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
                Com o envelhecimento, a abordagem cirúrgica precisa ser ainda mais criteriosa, e a família faz parte dessa decisão.
              </p>
            </div>

            <div className="mt-12 space-y-6 text-base leading-[1.8] text-primary-foreground/90 md:text-lg">
              <p>
                Pacientes acima de 70 anos com colelitíase sintomática podem e frequentemente devem ser operados. O risco de complicações graves aumenta quando a cirurgia é adiada — e quando essas complicações ocorrem, o tratamento exige cirurgia de urgência, com maior risco cirúrgico e recuperação mais prolongada.
              </p>
              <p>
                Uma meta-análise publicada em Digestive Surgery (Karger, 2017) avaliou 592 pacientes com idade média de 81 anos operados por colecistite aguda e documentou morbidade perioperatória de 24% e mortalidade de 3,5% — taxas superiores às observadas em pacientes mais jovens na mesma condição. Estudo publicado no JAMA Surgery em 2025 demonstrou que o tratamento cirúrgico em idosos com múltiplas comorbidades reduziu a mortalidade em 3% aos 30 dias e em 4% aos 90 dias, além de gerar menos readmissões hospitalares.
              </p>
              <p>
                A abordagem exige avaliação de risco cirúrgico mais detalhada (escala ASA, avaliação cardiológica), revisão cuidadosa de medicações em uso (especialmente anticoagulantes e antiagregantes), preparo nutricional e planejamento anestésico que considere a recuperação funcional, não apenas a física. O Dr. Eron Queiroz tem experiência específica com cirurgia digestiva em pacientes idosos e conduz essa avaliação de forma individualizada, incluindo a família nas decisões clínicas quando apropriado.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {[
                { Icon: ShieldCheck, label: "Avaliação de risco individualizada" },
                { Icon: ClipboardList, label: "Preparo pré-operatório adaptado" },
                { Icon: Users, label: "Acompanhamento pós-operatório com a família" },
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-start gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur-sm"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ backgroundColor: "color-mix(in oklab, var(--color-sage) 35%, transparent)" }}
                  >
                    <Icon size={20} aria-hidden="true" className="text-[var(--color-sage)]" />
                  </span>
                  <p className="text-base font-bold leading-snug text-primary-foreground">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 7 — Recuperação */}
        <section className="section-organic cv-auto bg-background">
          <OrganicBg
            variant="sage"
            opacity={0.05}
            shape="blob"
            className="-left-32 top-20 h-[460px] w-[460px]"
          />
          <OrganicBg
            variant="gold"
            opacity={0.035}
            shape="ring"
            className="-right-40 bottom-10 h-[480px] w-[480px]"
          />
          <Reveal className="relative mx-auto max-w-4xl px-6 py-20 lg:px-8 md:py-28">
            <p className="eyebrow mb-4">Pós-operatório</p>
            <span className="sage-rule mb-6" aria-hidden="true" />
            <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
              O que esperar na recuperação: uma linha do tempo realista
            </h2>

            <ol
              className="mt-14 space-y-0 pl-10"
              style={{ borderLeft: "2px solid color-mix(in oklab, var(--color-sage-strong) 50%, transparent)" }}
            >
              {recoveryTimeline.map((it, i) => (
                <li key={it.when} className="relative pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[46px] top-3 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-sage-strong)] bg-background"
                  />
                  <div className="flex items-baseline gap-5">
                    <span className="numeral-display" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-sage-strong)]">
                      {it.when}
                    </p>
                  </div>
                  <p className="mt-4 max-w-[68ch] text-base leading-[1.75] text-foreground/85 md:text-lg">
                    {it.text}
                  </p>
                  {i < recoveryTimeline.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mt-8 block h-px w-12 bg-[var(--color-gold)]/40"
                    />
                  ) : null}
                </li>
              ))}
            </ol>

            <p className="mt-10 border-t border-border pt-6 text-sm italic text-muted-foreground">
              Cada recuperação tem seu próprio ritmo. A equipe da Clínica Lívere está disponível para dúvidas entre as consultas.
            </p>
          </Reveal>
        </section>

        {/* SEÇÃO 8 — Quem é o Dr. Eron */}
        <section style={{ backgroundColor: "var(--color-primary-soft)" }} className="text-primary-foreground">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
            <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -z-10 rounded-[2rem]"
                  style={{ background: "color-mix(in oklab, black 20%, transparent)" }}
                />
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] shadow-xl">
                  <img
                    src={formal800.url}
                    srcSet={`${formal800.url} 1x, ${formal1200.url} 2x`}
                    alt="Retrato do Dr. Eron Queiroz, CRM-DF 26024, cirurgião do aparelho digestivo"
                    loading="lazy"
                    decoding="async"
                    width={896}
                    height={1152}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: "50% 30%" }}
                  />
                </div>
              </div>
              <div>
                <p className="eyebrow eyebrow-on-dark mb-4">Cirurgião do Aparelho Digestivo</p>
                <h2 className="text-3xl font-extrabold leading-tight text-primary-foreground sm:text-4xl md:text-[2.5rem]">
                  Dr. Eron Queiroz
                </h2>
                <p className="mt-3 text-sm tracking-wide text-[var(--color-sage)]">
                  CRM-DF 26024 &nbsp;|&nbsp; RQE 17127 &nbsp;|&nbsp; RQE 17279
                </p>

                <ul className="mt-8 space-y-3 text-[15px] leading-relaxed text-primary-foreground/90">
                  {[
                    "Medicina pela Universidade Federal de Goiás (UFG)",
                    "Residência em Cirurgia Geral — Hospital Lúcio Rebelo",
                    "Residência em Cirurgia do Aparelho Digestivo — Hospital das Clínicas da UFG",
                    "MBA em Gestão em Saúde — Fundação Getúlio Vargas (FGV)",
                    "Membro do Colégio Brasileiro de Cirurgia Digestiva (CBCD)",
                    "Membro da Associação Brasileira de Câncer Gástrico (ABCG)",
                    "Membro da Associação Latino-Americana de Câncer Gástrico",
                  ].map((c) => (
                    <li key={c} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-sage)]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[15px] font-semibold text-[var(--color-sage)]">
                  Opera em hospitais de referência de Brasília/DF.
                </p>

                <blockquote
                  className="mt-10 pl-6 text-lg italic leading-relaxed text-primary-foreground md:text-xl"
                  style={{ borderLeft: "3px solid var(--color-sage)" }}
                >
                  Acredito que o trabalho do cirurgião começa muito antes do centro cirúrgico e termina bem depois da alta. Meu objetivo é garantir que cada paciente  e sua família entenda o que está acontecendo, confie no plano e sinta que tem um profissional ao seu lado em cada etapa do processo.
                </blockquote>

                <p className="mt-8 flex items-start gap-3 text-sm text-primary-foreground/80">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
                  <span>
                    Atendimento na Clínica Lívere — Santos Dumont Medical Center, Bloco B, Sala 010-7, Lago Sul, Brasília/DF.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 9 — Depoimentos */}
        <GoogleReviewsSection data={data} />

        {/* SEÇÃO 10 — FAQ */}
        <section className="cv-auto bg-muted">
          <Reveal className="mx-auto max-w-4xl px-6 py-20 lg:px-8 md:py-28">
            <p className="eyebrow mb-4">Perguntas frequentes</p>
            <span className="sage-rule mb-6" aria-hidden="true" />
            <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
              Perguntas frequentes sobre cirurgia de vesícula
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Respondidas com clareza, porque dúvida não resolvida vira medo.
            </p>
            <div className="mt-12 rounded-2xl bg-background p-2 shadow-sm sm:p-4">
              <FaqAccordion items={faqItems} />
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO 11 — Autoridade (faixa sage clara, alinhada ao site existente) */}
        <section style={{ backgroundColor: "color-mix(in oklab, var(--color-sage) 35%, white)" }}>
          <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 md:py-20 text-center">
            <p className="eyebrow">Referências e diretrizes clínicas</p>
            <p className="measure-wide mx-auto mt-6 text-base leading-relaxed text-foreground/85 md:text-lg">
              As informações desta página têm caráter educativo e estão alinhadas com a literatura cirúrgica contemporânea e com as principais diretrizes clínicas para manejo de doenças biliares. Não substituem a consulta médica individual, que é o contexto adequado para avaliação de cada caso.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-80">
              {["CBCD", "SBCBM", "ABCG"].map((logo) => (
                <span
                  key={logo}
                  className="text-sm font-extrabold tracking-[0.22em] text-primary"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 11.5 — Referências bibliográficas */}
        <section className="cv-auto bg-muted">
          <div className="mx-auto max-w-3xl px-6 py-14 lg:px-8 md:py-16">
            <p className="eyebrow mb-4">Referências bibliográficas</p>
            <span className="sage-rule mb-6" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Os dados epidemiológicos, clínicos e estatísticos citados nesta página baseiam-se nas seguintes fontes:
            </p>
            <ol className="mt-6 space-y-3 text-[13px] leading-[1.7] text-foreground/75">
              <li className="flex gap-3">
                <span className="flex-shrink-0 font-bold text-[var(--color-sage-strong)]">1.</span>
                <span>Wakabayashi G, Iwashita Y, Hibi T, et al. Tokyo Guidelines 2018: surgical management of acute cholecystitis. Journal of Hepato-Biliary-Pancreatic Sciences. 2018;25(1):73-86.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 font-bold text-[var(--color-sage-strong)]">2.</span>
                <span>Loozen CS, van Ramshorst B, van Santvoort HC, Boerma D. Early Cholecystectomy for Acute Cholecystitis in the Elderly Population: A Systematic Review and Meta-Analysis. Digestive Surgery. 2017;34(5):371-379.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 font-bold text-[var(--color-sage-strong)]">3.</span>
                <span>Society of American Gastrointestinal and Endoscopic Surgeons (SAGES). Guidelines for the Clinical Application of Laparoscopic Biliary Tract Surgery. Disponível em sages.org/publications/guidelines.</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 font-bold text-[var(--color-sage-strong)]">4.</span>
                <span>Dados epidemiológicos nacionais: Sistema de Informações Hospitalares do SUS (SIH/DATASUS) e literatura brasileira em cirurgia do aparelho digestivo.</span>
              </li>
            </ol>
          </div>
        </section>

        {/* SEÇÃO 11.6 — Como funciona o atendimento */}
        <section className="cv-auto bg-background">
          <Reveal className="mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
            <span className="sage-rule mb-6" aria-hidden="true" />
            <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
              Como funciona o atendimento
            </h2>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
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
                <li key={step.n} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-serif-display text-xl text-gold">
                    {step.n}
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-primary">{step.t}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{step.p}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <WaButton
                href={WHATSAPP_URL}
                origem="secao_como_funciona"
                onTrack={(origem) => {
                  if (typeof window !== "undefined") {
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({ event: "whatsapp_click", origem });
                  }
                }}
              >
                Agendar consulta de avaliação
              </WaButton>
            </div>
          </Reveal>
        </section>

        {/* SEÇÃO 12 — Contato */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8 md:py-28 text-center">
            <span aria-hidden="true" className="sage-rule sage-rule-on-dark mx-auto" />
            <h2 className="mt-8 text-3xl font-extrabold leading-tight text-primary-foreground md:text-[2.5rem]">
              Tem dúvidas sobre o seu caso? Podemos conversar.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              Se depois de ler você ainda tiver dúvidas sobre se o seu caso precisa de avaliação cirúrgica — ou simplesmente quiser uma segunda opinião — entre em contato. Não há compromisso cirúrgico numa primeira consulta.
            </p>

            <div className="mt-10">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gtag-whatsapp inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-base font-bold text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sage)] focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                style={{
                  background:
                    "linear-gradient(180deg, var(--color-sage), var(--color-sage-strong))",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.484-1.32.13-.302.244-.917.244-1.234 0-.43-2.04-1.31-2.434-1.41zm-2.92 7.45a8.39 8.39 0 0 1-4.27-1.17l-3.06.97 1-3a8.45 8.45 0 1 1 6.33 3.2zm0-18.55a10.13 10.13 0 0 0-8.61 15.46L6 27.06l5.55-1.76A10.13 10.13 0 1 0 16.19 6.1z" />
                </svg>
                Falar pelo WhatsApp
              </a>
            </div>

            <div className="mt-10 space-y-3 text-sm text-primary-foreground/80">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-2">
                  <Phone size={14} aria-hidden="true" />
                  <a href="tel:+556135466409" className="hover:text-primary-foreground">
                    (61) 3546-6409
                  </a>
                </span>
                <span aria-hidden="true" className="text-primary-foreground/40">|</span>
                <span className="inline-flex items-center gap-2">
                  <Mail size={14} aria-hidden="true" />
                  <a href="mailto:clinicalivere@gmail.com" className="hover:text-primary-foreground">
                    clinicalivere@gmail.com
                  </a>
                </span>
                <span aria-hidden="true" className="text-primary-foreground/40">|</span>
                <span className="inline-flex items-center gap-2">
                  <Instagram size={14} aria-hidden="true" />
                  <a
                    href="https://www.instagram.com/dreronqueiroz/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Instagram do Dr. Eron Queiroz"
                    className="hover:text-primary-foreground"
                  >
                    @dreronqueiroz
                  </a>
                </span>
              </p>
              <p className="flex items-start justify-center gap-2 pt-1">
                <MapPin size={14} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground"
                >
                  Clínica Lívere — Santos Dumont Medical Center, Bloco B, Sala 010-7, Lago Sul, Brasília/DF
                </a>
              </p>
            </div>

            <p className="mt-16 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/55">
              © 2026 Dr. Eron Queiroz. Conteúdo médico revisado pelo Dr. Eron Queiroz, CRM-DF 26024. Última revisão: abril de 2026.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

function HeroSection({ data }: { data: GooglePlacesData | null }) {

  return (
    <section className="hero-navy relative isolate overflow-hidden text-primary-foreground">
      {/* Textura discreta — linhas orgânicas finas */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        style={{ opacity: 0.08 }}
      >
        <defs>
          <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="50%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#hero-line)" strokeWidth="1">
          <path d="M-50 220 C 260 140, 540 320, 820 240 S 1280 120, 1500 220" />
          <path d="M-50 360 C 280 280, 560 460, 860 380 S 1280 260, 1500 360" />
          <path d="M-50 500 C 260 420, 560 600, 840 520 S 1280 400, 1500 500" />
          <path d="M-50 640 C 280 560, 540 740, 820 660 S 1280 540, 1500 640" />
          <path d="M-50 780 C 260 700, 560 880, 840 800 S 1280 680, 1500 780" />
        </g>
      </svg>

      <div className="relative mx-auto grid min-h-[90vh] max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:gap-14 md:py-20 lg:gap-20 lg:px-8">
        <div>
          <p className="eyebrow eyebrow-on-dark mb-6 hero-rise hero-rise-1">Dr. Eron Queiroz</p>
          <img
            src={livereLogoLight200.url}
            srcSet={`${livereLogoLight200.url} 1x, ${livereLogoLight400.url} 2x`}
            alt="Logo Clínica Lívere"
            width={176}
            height={176}
            className="mb-8 h-16 w-auto hero-rise hero-rise-2 md:h-20 lg:h-24"
            style={{ opacity: 0.95 }}
            fetchPriority="high"
          />
          <h1 className="font-serif-display hero-rise hero-rise-2 text-[1.875rem] leading-[1.15] text-primary-foreground sm:text-[2.25rem] md:text-[2.5rem] lg:text-[2.875rem]">
            Cirurgia de vesícula em Brasília: avaliação criteriosa, explicação clara e acompanhamento{" "}
            <span className="text-gold italic">do início ao fim</span>
          </h1>

          <p className="hero-rise hero-rise-3 mt-4 text-[13px] tracking-[0.04em] text-primary-foreground/75 md:text-sm">
            CRM-DF 26024 · RQE 17279 · Cirurgião do Aparelho Digestivo
          </p>

          <p className="measure hero-rise hero-rise-4 mt-6 text-base leading-[1.7] text-primary-foreground/85 md:text-[1.0625rem]">
            Cada caso de vesícula tem uma história diferente. Antes de qualquer decisão cirúrgica, o Dr. Eron Queiroz avalia seus exames, seus sintomas e seu histórico. Explica exatamente o que está acontecendo e quais são suas opções.
          </p>

          <div className="hero-rise hero-rise-5 mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <WaButton
              href={WHATSAPP_URL}
              origem="hero"
              onTrack={(origem) => {
                if (typeof window !== "undefined") {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({ event: "whatsapp_click", origem });
                }
              }}
            >
              Agendar avaliação pelo WhatsApp
            </WaButton>
          </div>

          {/* Selo de prova social — Google reviews ao vivo */}
          <GoogleRatingBadge data={data} />

          <p className="hero-rise hero-rise-5 mt-4 text-sm text-primary-foreground/70">
            Atendimento particular, com recibo para reembolso.
          </p>

          <div className="hero-rise hero-rise-5 mt-6 flex items-start gap-3 text-[13px] leading-relaxed text-primary-foreground/70 md:text-sm">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
            <span>Clínica Lívere — Santos Dumont Medical Center, Bloco B, Sala 010-7, Lago Sul, Brasília/DF</span>
          </div>
        </div>

        <div className="hero-rise hero-rise-image relative mx-auto w-full max-w-sm md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-5 -z-10 rounded-[2.25rem]"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in oklab, var(--color-gold) 28%, transparent), color-mix(in oklab, var(--color-primary-soft) 55%, transparent))",
              filter: "blur(2px)",
            }}
          />
          <div className="portrait-treatment relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem]">
            <img
              src={portrait720.url}
              srcSet={`${portrait480.url} 480w, ${portrait720.url} 720w, ${portrait1200.url} 1200w`}
              sizes="(min-width: 768px) 500px, 100vw"
              alt="Retrato profissional do Dr. Eron Queiroz, cirurgião do aparelho digestivo, em ambiente clínico"
              width={896}
              height={1152}
              decoding="async"
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 20%", transform: "scale(1.22)", transformOrigin: "50% 20%" }}
              fetchPriority="high"
            />
            <span aria-hidden="true" className="portrait-tint" />
          </div>
          {/* Filete dourado decorativo */}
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
