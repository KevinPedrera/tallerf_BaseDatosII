import { Routes } from '@angular/router';
import { Page404 } from './shared/page-404/page-404';
import { Home } from './features/home/home';
import { Estadisticas } from './features/estadisticas/estadisticas';
import { Tendencias } from './features/tendencias/tendencias';

export const routes: Routes = [
    // Ruta inicial
    { path: '', component: Home },
    
    // Nuestras dos páginas del proyecto
    { path: 'estadisticas', component: Estadisticas },
    { path: 'tendencias', component: Tendencias },
    
    // Sin ruta
    { path: '**', component: Page404 }
];