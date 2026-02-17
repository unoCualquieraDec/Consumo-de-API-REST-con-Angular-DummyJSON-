import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';
import { ProductsComponent } from './pages/products/products';
import { RecipesComponent } from './pages/recipes/recipes';

export const routes: Routes = [
    {
        path: '',
        component: ShellComponent,
        children: [
            { path: 'products', component: ProductsComponent },
            { path: 'recipes', component: RecipesComponent },

            { path: '', redirectTo: 'products', pathMatch: 'full' },
            { path: '**', redirectTo: 'products' },
        ],
    },
];
