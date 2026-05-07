import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

// 1. Corrige la importación para que traiga AppComponent
import { AppComponent } from './app/app'; // (Usa './app/app' si tu archivo no tiene el .component)

// 2. Asegúrate de arrancar la aplicación con AppComponent
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));