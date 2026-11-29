import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, cameraOutline, trashOutline } from 'ionicons/icons';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

// Registra los íconos usados en la app: sin esto, ion-icon no logra
// cargar el SVG en los componentes standalone y el botón queda sin dibujar.
addIcons({ 'add-outline': addOutline, 'camera-outline': cameraOutline, 'trash-outline': trashOutline });

bootstrapApplication(AppComponent, {
  providers: [
    // Sin esto, Angular no vuelve a pintar la pantalla solo cuando termina
    // una tarea asíncrona (como guardar un aviso): hay que pedirlo
    // explícitamente aunque Zone.js esté cargado.
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
  ],
});
