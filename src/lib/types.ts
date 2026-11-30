export type Ingredient = { name: string; measure: string };
export type Step = { text: string; minutes?: number };
export type DishKind = "Suyuq ovqat" | "Quyuq ovqat" | "Xamirli ovqat" | "Salat" | "Desert";

export type Recipe = {
  id: string;
  source: "local" | "global";
  title: string;
  image: string;
  time: number;
  easy?: boolean;
  cuisine: string;
  kind: DishKind;
  ingredients: Ingredient[];
  steps: Step[];
  youtubeId?: string;
};

export type ShoppingItem = { id: string; text: string; done: boolean };
