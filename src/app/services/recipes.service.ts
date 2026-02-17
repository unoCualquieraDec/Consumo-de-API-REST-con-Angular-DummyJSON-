import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RecipesResponse } from '../models/recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipesService {
    private http = inject(HttpClient);

    getRecipes() {
        return this.http.get<RecipesResponse>('https://dummyjson.com/recipes');
    }
}
