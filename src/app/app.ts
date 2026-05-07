import { Component } from '@angular/core';
import { PhotoFormComponent } from './components/photo-form/photo-form';
import { PhotoGridComponent } from './components/photo-grid/photo-grid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PhotoFormComponent, PhotoGridComponent],
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h1 style="text-align: center;">Galería en Línea</h1>
      <app-photo-form />
      <app-photo-grid />
    </div>
  `
})
export class AppComponent {}