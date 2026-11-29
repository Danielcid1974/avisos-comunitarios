import type { Routes } from '@angular/router';

export const routes: Routes = [
  // Al abrir la app, redirige al listado
  { path: '', redirectTo: 'avisos', pathMatch: 'full' },

  // Pantalla 1: listado de avisos del usuario
  {
    path: 'avisos',
    loadComponent: () =>
      import('./pages/listar-avisos/listar-avisos.page').then(m => m.ListarAvisosPage),
  },

  // Pantalla 2: formulario para crear un aviso
  {
    path: 'avisos/nuevo',
    loadComponent: () =>
      import('./pages/crear-aviso/crear-aviso.page').then(m => m.CrearAvisoPage),
  },
];
