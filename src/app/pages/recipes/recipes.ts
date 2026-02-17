import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipesService } from '../../services/recipes.service';
import { Recipe } from '../../models/recipe.model';
import { RecipeCardComponent } from '../../shared/cards/recipe-card/recipe-card';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent],
  templateUrl: './recipes.html',
})
export class RecipesComponent implements OnInit {
  recipes: Recipe[] = [];
  private recipesService = inject(RecipesService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.recipesService.getRecipes().subscribe((res) => {
      this.recipes = res.recipes.slice(0, 12);
      this.cdr.detectChanges();
    });
  }
}
