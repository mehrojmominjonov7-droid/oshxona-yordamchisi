import { describe, expect, it } from "vitest";
import { ALL_RECIPES, searchRecipes } from "@/lib/recipes";

describe("recipes", () => {
  it("has more than 100 dishes", () => expect(ALL_RECIPES.length).toBeGreaterThan(100));
  it("filters fridge matches by dish type", () => {
    const found = searchRecipes("", "Suyuq ovqat", ["Guruch"]);
    expect(found.length).toBeGreaterThan(0);
    expect(found.every(({ recipe, hits }) => recipe.kind === "Suyuq ovqat" && hits > 0)).toBe(true);
  });
});
