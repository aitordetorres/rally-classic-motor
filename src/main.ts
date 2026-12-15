import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/routes';

// Arranco Angular con las rutas y activo las peticiones HTTP.
bootstrapApplication(App, {
  providers: [provideRouter(routes), provideHttpClient()],
}).catch(error => console.error(error));
