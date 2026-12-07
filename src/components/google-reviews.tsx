import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { H2, Section } from "@/components/specialty-page";
import type { GooglePlacesData, GoogleReview } from "@/lib/google-reviews.functions";

const GOOGLE_REVIEWS_URL =
  "https://search.google.com/local/reviews?placeid=ChIJcTY0vxKTcQ0RO4RJ7UWbh5I";

type LiveGooglePlacesData = GooglePlacesData & {
  rating: number;
  userRatingCount: number;
};

export function hasGoogleRating(
  data: GooglePlacesData | null | undefined,
): data is LiveGooglePlacesData {
  return data?.rating != null && data.userRatingCount != null;
}

export function hasGoogleReviews(
  data: GooglePlacesData | null | undefined,
): data is LiveGooglePlacesData {
  return hasGoogleRating(data) && data.reviews.some((review) => review.text.trim().length > 0);
}

export function formatGoogleRating(rating: number) {
  return rating.toFixed(1).replace(".", ",");
}

export function GoogleRatingBadge({ data }: { data: GooglePlacesData | null | undefined }) {
  if (!hasGoogleRating(data)) return <div className="mt-8 min-h-[42px]" aria-hidden="true" />;

  return (
    <div className="hero-rise hero-rise-5 mt-8 inline-flex items-center gap-3 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-4 py-2 backdrop-blur-sm">
      <span className="text-base font-bold text-gold" aria-hidden="true">★</span>
      <span className="text-sm font-semibold tracking-wide text-primary-foreground">
        {formatGoogleRating(data.rating)} <span className="text-primary-foreground/60">·</span>{" "}
        {data.userRatingCount} avaliações no Google
      </span>
    </div>
  );
}

function StarRow({ count = 5, colorClass = "text-[#FBBF24]" }: { count?: number; colorClass?: string }) {
  return (
    <div className={`flex gap-0.5 ${colorClass}`} aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </div>
  );
}

function ReviewsHeader({ data }: { data: LiveGooglePlacesData }) {
  return (
    <div className="mt-6 inline-flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <span className="text-3xl font-extrabold text-primary">{formatGoogleRating(data.rating)}</span>
        <StarRow />
      </div>
      <p className="text-sm font-semibold text-foreground">
        {data.userRatingCount} avaliações no Google
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Avaliações verificadas — fonte: Google
      </p>
    </div>
  );
}

function ReviewCard({
  text,
  name,
  when,
  rating = 5,
}: {
  text: string;
  name: string;
  when?: string;
  rating?: number;
}) {
  const stars = Math.max(1, Math.min(5, Math.round(rating)));
  return (
    <article className="hover-lift flex flex-col rounded-2xl border border-border bg-muted p-7 shadow-sm">
      <div className="flex items-center justify-between">
        <StarRow count={stars} colorClass="text-[#C9A84C]" />
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-muted-foreground"
          style={{ backgroundColor: "var(--color-background)" }}
          aria-label="Avaliação Google"
        >
          G
        </span>
      </div>
      <p className="mt-5 flex-1 text-[15px] leading-[1.7] text-foreground/85">
        “{text}”
      </p>
      <div className="mt-6 border-t border-border pt-4">
        <p className="text-sm font-bold text-primary">{name}</p>
        {when ? <p className="mt-0.5 text-xs text-muted-foreground">{when}</p> : null}
      </div>
    </article>
  );
}

function ReviewsGrid({ reviews }: { reviews: GoogleReview[] }) {
  const liveReviews = reviews.filter((review) => review.text.trim().length > 0);

  return (
    <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
      {liveReviews.map((review, index) => (
        <ReviewCard
          key={`${review.authorName}-${index}`}
          text={review.text}
          name={review.authorName}
          when={review.relativePublishTimeDescription}
          rating={review.rating}
        />
      ))}
    </div>
  );
}

function AllReviewsLink() {
  return (
    <div className="mt-10 text-center">
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        Ver todas as avaliações no Google
      </a>
    </div>
  );
}

export function GoogleReviewsSection({
  data,
  variant = "home",
  tone = "cool",
}: {
  data: GooglePlacesData | null | undefined;
  variant?: "home" | "specialty";
  tone?: "white" | "cream" | "cool";
}) {
  if (!hasGoogleReviews(data)) return null;

  if (variant === "specialty") {
    return (
      <Section tone={tone}>
        <p className="eyebrow mb-4">Avaliações</p>
        <H2>O que dizem os pacientes</H2>
        <div className="text-center">
          <ReviewsHeader data={data} />
        </div>
        <ReviewsGrid reviews={data.reviews} />
        <AllReviewsLink />
      </Section>
    );
  }

  return (
    <section className="cv-auto">
      <Reveal className="mx-auto max-w-6xl px-6 py-20 lg:px-8 md:py-28">
        <div className="text-center">
          <p className="eyebrow mb-4">Avaliações</p>
          <h2 className="text-[1.65rem] font-extrabold text-primary sm:text-3xl md:text-[2.1rem]">
            O que dizem os pacientes
          </h2>
          <ReviewsHeader data={data} />
        </div>
        <ReviewsGrid reviews={data.reviews} />
        <AllReviewsLink />
      </Reveal>
    </section>
  );
}
