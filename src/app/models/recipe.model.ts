export interface Recipe {
    id: number;
    name: string;
    cuisine: string;
    difficulty: string;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    image: string;
}

export interface RecipesResponse {
    recipes: Recipe[];
}
