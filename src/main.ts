import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

ModuleRegistry.registerModules([AllCommunityModule]);
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),provideHttpClient()
  ]
});

