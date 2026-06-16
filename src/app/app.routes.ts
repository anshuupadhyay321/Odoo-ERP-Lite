import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: 'employees',
        canActivate: [authGuard], // Guard will check our AuthService signal
        loadChildren: () => import('./features/employees/employees.routes').then(m => m.EMPLOYEES_ROUTES)
    },
    // Add this route block inside your main routes array:
    {
        path: 'timeoff',
        canActivate: [authGuard],
        loadChildren: () => import('./features/timeoff/timeoff.routes').then(m => m.TIMEOFF_ROUTES)
    },
    // Append these items securely inside your main application routes definition list array:
    {
        path: 'inventory',
        canActivate: [authGuard],
        loadChildren: () => import('./features/inventory/inventory.routes').then(m => m.INVENTORY_ROUTES)
    },
    {
        path: 'purchase',
        canActivate: [authGuard],
        loadChildren: () => import('./features/purchase/purchase.routes').then(m => m.PURCHASE_ROUTES)
    },
    {
        path: 'sales',
        canActivate: [authGuard],
        loadChildren: () => import('./features/sales/sales.routes').then(m => m.SALES_ROUTES)
    },
    // Catch-all fallbacks
    { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
    { path: '**', redirectTo: 'auth/login' }
];