import { describe, expect, it } from "vitest";
import { formatGoogleRating, hasGoogleRating, hasGoogleReviews } from "./google-reviews";
import type { GooglePlacesData } from "@/lib/google-reviews.functions";

const review = {
  authorName: "Paciente",
  text: "Avaliação real.",
  rating: 5,
  relativePublishTimeDescription: "há uma semana",
};

function data(overrides: Partial<GooglePlacesData> = {}): GooglePlacesData {
  return { rating: 4.9, userRatingCount: 89, reviews: [review], ...overrides };
}

describe("dados das avaliações do Google", () => {
  it("não exibe o selo quando os dados não estão disponíveis", () => {
    expect(hasGoogleRating(null)).toBe(false);
    expect(hasGoogleRating(undefined)).toBe(false);
  });

  it("não exibe o selo sem nota ou quantidade real", () => {
    expect(hasGoogleRating(data({ rating: null }))).toBe(false);
    expect(hasGoogleRating(data({ userRatingCount: null }))).toBe(false);
  });

  it("aceita nota e quantidade vindas dos dados", () => {
    expect(hasGoogleRating(data({ rating: 4.8, userRatingCount: 102 }))).toBe(true);
    expect(formatGoogleRating(4.8)).toBe("4,8");
  });

  it("não exibe a seção sem avaliações com texto", () => {
    expect(hasGoogleReviews(data({ reviews: [] }))).toBe(false);
    expect(hasGoogleReviews(data({ reviews: [{ ...review, text: "  " }] }))).toBe(false);
  });

  it("não exibe a seção se nota ou quantidade estiver ausente, mesmo com avaliações", () => {
    expect(hasGoogleReviews(data({ rating: null }))).toBe(false);
    expect(hasGoogleReviews(data({ userRatingCount: null }))).toBe(false);
  });

  it("exibe a seção somente com nota, quantidade e avaliações reais", () => {
    expect(hasGoogleReviews(data())).toBe(true);
  });
});
