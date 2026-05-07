import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GalleryService } from '../../services/gallery';

@Component({
  selector: 'app-photo-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="form-container">
      <input [(ngModel)]="title" placeholder="Título de la imagen" />
      <input [(ngModel)]="url" placeholder="URL de la imagen" />
      <button (click)="save()">Agregar a Galería</button>
    </div>
  `,
  styles: [`
    .form-container { 
      background-color: var(--spotify-card);
      padding: 20px; 
      border-radius: 8px; 
      display: flex; 
      gap: 15px; 
      justify-content: center; 
      margin-bottom: 2rem;
    }
    input { 
      background-color: #2a2a2a; 
      border: 1px solid transparent; 
      color: var(--text-main); 
      padding: 12px 20px; 
      border-radius: 500px; /* Estilo píldora */
      outline: none; 
      transition: border-color 0.2s, background-color 0.2s;
      width: 250px;
    }
    input:focus { 
      background-color: #333;
      border-color: var(--text-muted); 
    }
    button { 
      background-color: var(--spotify-green); 
      color: #000; 
      font-weight: 700;
      letter-spacing: 0.5px;
      border: none; 
      border-radius: 500px; 
      padding: 12px 32px; 
      cursor: pointer; 
      transition: transform 0.2s, background-color 0.2s; 
    }
    button:hover { 
      background-color: var(--spotify-green-hover); 
      transform: scale(1.04); 
    }
  `]
})
export class PhotoFormComponent {
  title = '';
  url = '';
  private galleryService = inject(GalleryService);

  save() {
    if (this.title && this.url) {
      this.galleryService.addPhoto(this.title, this.url);
      this.title = ''; // Limpiar campos
      this.url = '';
    }
  }
}