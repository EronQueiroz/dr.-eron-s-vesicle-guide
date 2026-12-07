import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";

import appCss from "../styles.css?url";

const GTAG_INLINE_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-36EEMZ49QS');`;

const GTM_LOADER_SCRIPT = `window.dataLayer=window.dataLayer||[];
(function(){function loadGTM(){if(window.__gtmLoaded)return;window.__gtmLoaded=true;
window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=document.getElementsByTagName('script')[0],j=document.createElement('script');
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=GTM-5FX97H6L&l=dataLayer';
f.parentNode.insertBefore(j,f);}
var start=function(){if('requestIdleCallback' in window){requestIdleCallback(loadGTM,{timeout:2500});}else{setTimeout(loadGTM,1500);}};
if(document.readyState==='complete'){start();}else{window.addEventListener('load',start,{once:true});}})();`;

const META_PIXEL_SCRIPT = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1723501748853368');
fbq('track', 'PageView');`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Dr. Eron Queiroz" },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Dr. Eron Queiroz — Clínica Lívere" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "google-site-verification", content: "x3jyOjs7gpUcJga1GLhN57-mz1P-PS2ZWTTSwZ0ps_0" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mulish:wght@400;600;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,500&display=swap",
      },
    ],
    scripts: [
      { async: true, src: "https://www.googletagmanager.com/gtag/js?id=G-36EEMZ49QS" },
      { children: GTAG_INLINE_SCRIPT },
      { children: META_PIXEL_SCRIPT },
      { children: GTM_LOADER_SCRIPT },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

const GOOGLE_TAG_SCRIPT = `
  document.addEventListener('DOMContentLoaded', function() {
    var whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        if (typeof gtag !== 'undefined') {
          gtag('event', 'conversion_whatsapp', {
            'event_category': 'contato',
            'event_label': 'whatsapp_vesicula',
            'value': 1
          });
        }
      });
    });
    var phoneLinks = document.querySelectorAll('a[href*="tel:"]');
    phoneLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        if (typeof gtag !== 'undefined') {
          gtag('event', 'conversion_telefone', {
            'event_category': 'contato',
            'event_label': 'telefone_vesicula',
            'value': 1
          });
        }
      });
    });
  });
`;

const JSON_LD_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physician",
      "@id": "https://vesicula.dreronqueiroz.com.br/#physician",
      name: "Dr. Eron Queiroz",
      alternateName: "Eron Queiroz",
      description:
        "Cirurgião do Aparelho Digestivo especializado em cirurgia de vesícula biliar em Brasília/DF. Atendimento na Clínica Lívere, Lago Sul.",
      medicalSpecialty: "Cirurgia do Aparelho Digestivo",
      identifier: "CRM-DF 26024",
      hasCredential: ["CRM-DF 26024", "RQE 17127", "RQE 17279"],
      alumniOf: [
        { "@type": "EducationalOrganization", name: "Universidade Federal de Goiás (UFG)" },
        { "@type": "EducationalOrganization", name: "Fundação Getúlio Vargas (FGV)" },
      ],
      memberOf: [
        { "@type": "MedicalOrganization", name: "Colégio Brasileiro de Cirurgia Digestiva (CBCD)" },
        { "@type": "MedicalOrganization", name: "Associação Brasileira de Câncer Gástrico (ABCG)" },
      ],
      worksFor: { "@id": "https://vesicula.dreronqueiroz.com.br/#clinic" },
      url: "https://vesicula.dreronqueiroz.com.br/",
      telephone: "+55-61-3546-6409",
      email: "clinicalivere@gmail.com",
    },
    {
      "@type": ["MedicalBusiness", "LocalBusiness"],
      "@id": "https://vesicula.dreronqueiroz.com.br/#clinic",
      name: "Clínica Lívere — Dr. Eron Queiroz",
      description:
        "Clínica especializada em cirurgia do aparelho digestivo em Brasília/DF. Referência em cirurgia de vesícula biliar (colecistectomia videolaparoscópica).",
      url: "https://vesicula.dreronqueiroz.com.br/",
      telephone: "+55-61-3546-6409",
      email: "clinicalivere@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "St. de Habitações Individuais Sul, Ed. Santos Dumont Medical Center, Bloco B, Sala 010-7",
        addressLocality: "Brasília",
        addressRegion: "DF",
        postalCode: "71605-170",
        addressCountry: "BR",
      },
      geo: { "@type": "GeoCoordinates", latitude: -15.8356, longitude: -47.9298 },
      areaServed: { "@type": "City", name: "Brasília" },
      medicalSpecialty: "Cirurgia do Aparelho Digestivo",
      priceRange: "$$$$",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        reviewCount: "89",
        bestRating: "5",
        worstRating: "1",
      },
      review: [
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Elaine Martins" },
          reviewRating: { "@type": "Rating", ratingValue: "5" },
          reviewBody:
            "Gratidão imensa ao Dr. Eron. Ele foi extremamente atencioso, gentil e cuidadoso comigo antes, durante e após a cirurgia de retirada da vesícula. Tranquilizou meu esposo, prestando informações a todo momento. E a cicatrização dos pontos da cirurgia ficou perfeita.",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Ivanice Cunha Nunes" },
          reviewRating: { "@type": "Rating", ratingValue: "5" },
          reviewBody:
            "Excelente médico! Com excelente equipe! Foi a pessoa certa na hora certa quando precisei tratar-me com pedras na vesícula. Olhar amplo, acolhedor e simpático!",
        },
        {
          "@type": "Review",
          author: { "@type": "Person", name: "Laura Isabel Furtado" },
          reviewRating: { "@type": "Rating", ratingValue: "5" },
          reviewBody:
            "Ele fez a cirurgia da remoção da minha vesícula. É um dos melhores médicos que conheci. Gostaria que todos fossem como ele. Recomendo muito!",
        },
      ],
    },
    {
      "@type": "MedicalProcedure",
      "@id": "https://vesicula.dreronqueiroz.com.br/#procedure",
      name: "Colecistectomia Videolaparoscópica",
      alternateName: "Cirurgia de Vesícula por Vídeo",
      description:
        "Remoção cirúrgica da vesícula biliar por técnica minimamente invasiva com 3 a 4 incisões de 5 a 10mm. Padrão-ouro mundial para tratamento de colelitíase sintomática.",
      procedureType: "Surgical",
      bodyLocation: "Vesícula biliar",
      followup: "Consulta de retorno em 7 a 10 dias após a cirurgia.",
      preparation: "Jejum de 8 horas, revisão de medicações em uso, avaliação pré-anestésica.",
      howPerformed:
        "Videolaparoscopia com anestesia geral. Duração média de 40 a 60 minutos em casos eletivos.",
      performer: { "@id": "https://vesicula.dreronqueiroz.com.br/#physician" },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Preciso operar mesmo se não estou sentindo nada?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A avaliação é sempre individualizada. Mesmo pacientes sem sintomas são orientados a consultar um cirurgião do aparelho digestivo para entender o caso em profundidade — tamanho e localização das pedras, histórico clínico, idade e fatores de risco influenciam na decisão.",
          },
        },
        {
          "@type": "Question",
          name: "A cirurgia por vídeo é segura para idosos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim, desde que haja avaliação pré-operatória adequada. A colecistectomia videolaparoscópica é preferível à cirurgia aberta mesmo em pacientes idosos por causar menos trauma cirúrgico e permitir recuperação mais rápida.",
          },
        },
        {
          "@type": "Question",
          name: "Quanto tempo dura a internação para colecistectomia?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A internação dura em média 12 a 24 horas. A maioria dos pacientes recebe alta no mesmo dia da cirurgia ou na manhã seguinte.",
          },
        },
        {
          "@type": "Question",
          name: "Quando posso voltar ao trabalho depois da cirurgia de vesícula?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Para trabalhos de escritório ou atividades sedentárias, o retorno ocorre entre 5 e 10 dias após a cirurgia. Para atividades físicas ou trabalhos que exijam esforço, o prazo é de 3 a 4 semanas.",
          },
        },
        {
          "@type": "Question",
          name: "Posso fazer a avaliação sem me comprometer a operar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. A consulta de avaliação serve exatamente para entender seu caso com profundidade e discutir opções. Não há nenhum compromisso cirúrgico numa primeira consulta.",
          },
        },
        {
          "@type": "Question",
          name: "O atendimento é por convênio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A consulta é particular. Na cirurgia, o seu plano de saúde pode cobrir as despesas hospitalares, e os honorários da equipe cirúrgica são particulares. Emitimos relatório e recibo para você pedir o reembolso ao plano.",
          },
        },
        {
          "@type": "Question",
          name: "Posso comer normalmente depois de retirar a vesícula?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Na maioria dos casos, sim, após um período inicial de adaptação. A grande maioria dos pacientes volta a se alimentar normalmente após 1 a 2 meses, sem restrições significativas.",
          },
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://vesicula.dreronqueiroz.com.br/#webpage",
      url: "https://vesicula.dreronqueiroz.com.br/",
      name: "Cirurgia de Vesícula em Brasília | Dr. Eron Queiroz — Clínica Lívere",
      description:
        "Dr. Eron Queiroz, cirurgião do aparelho digestivo em Brasília/DF, CRM-DF 26024. Avaliação individualizada para cirurgia de vesícula biliar (colecistectomia) por videolaparoscopia na Clínica Lívere, Lago Sul.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": "https://vesicula.dreronqueiroz.com.br/#clinic" },
      about: { "@id": "https://vesicula.dreronqueiroz.com.br/#procedure" },
      author: { "@id": "https://vesicula.dreronqueiroz.com.br/#physician" },
      dateModified: "2026-04-17",
      keywords:
        "cirurgia vesícula Brasília, colecistectomia Brasília, cirurgião vesícula DF, pedra na vesícula Brasília, Dr. Eron Queiroz",
    },
  ],
};

function RootShell({ children }: { children: React.ReactNode }) {
  // O schema da página de vesícula só vale para "/"; outras páginas declaram o próprio.
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: GOOGLE_TAG_SCRIPT }} />
        {pathname === "/" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
          />
        )}
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5FX97H6L"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
