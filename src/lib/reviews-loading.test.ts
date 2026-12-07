import { afterEach, describe, expect, it, vi } from "vitest";
import { reviewsWithinDeadline } from "./reviews-loading";
import { createReviewsMemoryCache, REVIEWS_CACHE_TTL_MS } from "./reviews-memory-cache";
import type { GooglePlacesData } from "./google-reviews.functions";

const data: GooglePlacesData = { rating: 4.8, userRatingCount: 102, reviews: [] };
afterEach(() => vi.useRealTimers());

describe("avaliações sem bloquear o HTML", () => {
  it("libera a página aos 300 ms, mas não cancela o resultado tardio", async () => {
    vi.useFakeTimers();
    let finish: ((value: GooglePlacesData) => void) | undefined;
    const pending = new Promise<GooglePlacesData>((resolve) => { finish = resolve; });
    const result = reviewsWithinDeadline(() => pending);
    let settled = false;
    void result.then(() => { settled = true; });
    await vi.advanceTimersByTimeAsync(299);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(await result).toBeNull();
    finish?.(data);
    expect(await pending).toEqual(data);
  });

  it("preserva a nota e a quantidade reais quando chegam antes do prazo", async () => {
    expect(await reviewsWithinDeadline(async () => data)).toEqual(data);
  });

  it("falhas não impedem o carregamento da página", async () => {
    expect(await reviewsWithinDeadline(async () => { throw new Error("offline"); })).toBeNull();
  });
});

describe("cache em memória das avaliações", () => {
  it("não repete a consulta durante a validade e respeita as 24 horas da fonte", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-07T00:00:00Z"));
    const read = createReviewsMemoryCache();
    const expiresAt = Date.now() + REVIEWS_CACHE_TTL_MS;
    const load = vi.fn(async () => ({ data, expiresAt }));
    expect(await read(load)).toEqual(data);
    await vi.advanceTimersByTimeAsync(24 * 60 * 60 * 1000 - 1);
    await read(load);
    expect(load).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await read(load);
    expect(load).toHaveBeenCalledTimes(2);
  });

  it("compartilha uma única consulta entre visitas simultâneas", async () => {
    const read = createReviewsMemoryCache();
    const load = vi.fn(async () => ({ data, expiresAt: Date.now() + 1000 }));
    expect(await Promise.all([read(load), read(load), read(load)])).toEqual([data, data, data]);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("não prolonga em 24 h dados que já estavam perto de expirar no banco", async () => {
    vi.useFakeTimers();
    const read = createReviewsMemoryCache();
    const load = vi.fn(async () => ({ data, expiresAt: Date.now() + 1000 }));
    await read(load);
    await vi.advanceTimersByTimeAsync(1000);
    await read(load);
    expect(load).toHaveBeenCalledTimes(2);
  });
});