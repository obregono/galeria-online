import { Component, inject } from '@angular/core';
import { GalleryService } from '../../services/gallery';

@Component({
  selector: 'app-photo-grid',
  standalone: true,
  template: `
    <div class="stats">
      <h2>Total de Likes: ❤️ {{ galleryService.totalLikes() }}</h2>
    </div>

    <div class="grid">
      @for (photo of galleryService.photos(); track photo.id) {
        <div class="card">
          <img [src]="photo.url" [alt]="photo.title" />
          <h3>{{ photo.title }}</h3>
          <div class="actions">
            <button class="btn-like" (click)="galleryService.likePhoto(photo.id)">❤️ {{ photo.likes }}</button>
            <button class="btn-delete" (click)="galleryService.deletePhoto(photo.id)">Eliminar</button>
          </div>
        </div>
      } @empty {
        <p>Aún no hay fotos</p>
      }
    </div>
  `,
  styles: [`
    .stats { 
      text-align: center; 
      margin-bottom: 24px; 
      color: var(--text-main); 
      font-size: 1.2rem;
    }
    .stats span {
      color: var(--spotify-green);
      font-weight: bold;
    }
    .grid { 
      display: grid; 
      /* Grid responsivo para las tarjetas */
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); 
      gap: 24px; 
    }
    .card { 
      background-color: var(--spotify-card); 
      padding: 16px; 
      border-radius: 8px; 
      transition: background-color 0.3s ease; 
    }
    .card:hover { 
      background-color: var(--spotify-card-hover); 
    }
    img { 
      width: 100%; 
      aspect-ratio: 1 / 1; /* Formato cuadrado estilo Instagram */
      object-fit: cover; 
      border-radius: 8px; 
      box-shadow: 0 8px 24px rgba(0,0,0,0.5); 
    }
    h3 { 
      margin: 16px 0 8px 0; 
      font-size: 1rem; 
      color: var(--text-main); 
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis; /* Pone "..." si el texto es muy largo */
    }
    .actions { 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      margin-top: 12px; 
    }
    .btn-like { 
      background-color: var(--spotify-green); 
      color: #000; /* Texto en negro para que contraste con el verde */
      font-weight: 700;
      border: none; 
      border-radius: 500px; /* Bordes totalmente redondeados */
      padding: 6px 16px; /* Espaciado interno para darle la forma */
      font-size: 0.95rem;
      cursor: pointer; 
      display: flex; 
      align-items: center; 
      gap: 6px; /* Espacio entre el corazoncito y el número */
      transition: transform 0.2s, background-color 0.2s; 
    }
    
    .btn-like:hover { 
      background-color: var(--spotify-green-hover); 
      transform: scale(1.04); /* Pequeño efecto de zoom al pasar el mouse */
    }
    .btn-delete { 
      background: transparent; 
      color: var(--text-muted); 
      border: none; 
      font-size: 0.85rem; 
      cursor: pointer; 
      transition: color 0.2s;
    }
    .btn-delete:hover { 
      color: var(--danger-red); 
      text-decoration: underline; 
    }
  `]
})
export class PhotoGridComponent {
  public galleryService = inject(GalleryService);
}