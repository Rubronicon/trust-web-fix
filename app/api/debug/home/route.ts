import { NextResponse } from "next/server";
import { getCategories, getRecommendations } from "@/lib/data";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const results: Record<string, { ok: boolean; error?: string; count?: number }> =
    {};

  try {
    const count = await prisma.category.count();
    results.categoryCount = { ok: true, count };
  } catch (error) {
    results.categoryCount = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const count = await prisma.professional.count();
    results.professionalCount = { ok: true, count };
  } catch (error) {
    results.professionalCount = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const rows = await prisma.recommendation.findMany({
      include: { user: true, professional: true },
      take: 1,
    });
    results.recommendationInclude = { ok: true, count: rows.length };
  } catch (error) {
    results.recommendationInclude = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const categories = await getCategories();
    results.getCategories = { ok: true, count: categories.length };
  } catch (error) {
    results.getCategories = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  try {
    const recommendations = await getRecommendations();
    results.getRecommendations = { ok: true, count: recommendations.length };
  } catch (error) {
    results.getRecommendations = {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }

  const healthy = Object.values(results).every((r) => r.ok);

  return NextResponse.json(
    { status: healthy ? "ok" : "error", results },
    { status: healthy ? 200 : 500 }
  );
}
