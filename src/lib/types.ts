export type Ingredient = { name: string; measure: string; key?: string };
export type Step = { text: string; minutes?: number };

export type RecipeSummary = {
  id: string;
  source: "local" | "global";
  title: string;
  image: string;
  time?: number;
  easy?: boolean;
  cuisine?: string;
  category?: string;
};

export type Recipe = RecipeSummary & {
  ingredients: Ingredient[];
  steps: Step[];
  youtube?: string;
};

export type ShoppingItem = { id: string; text: string; done: boolean };
