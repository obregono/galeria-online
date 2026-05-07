import { Injectable, signal, computed } from '@angular/core';
import { Photo } from '../models/photo.model';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  // Punto 6: Persistencia en sesión (Arreglo privado reactivo)
  private photosSignal = signal<Photo[]>([]);

  // Exponemos la señal como de solo lectura para los componentes
  public photos = this.photosSignal.asReadonly();

  // Punto 5: Contador total de likes acumulados (Computed Signal)
  public totalLikes = computed(() => 
    this.photosSignal().reduce((acc, photo) => acc + photo.likes, 0)
  );

  // Punto 2: Agregar nueva foto
  addPhoto(title: string, url: string) {
    const newPhoto: Photo = {
      id: Date.now(), // ID único temporal
      title,
      url,
      likes: 0
    };
    this.photosSignal.update(photos => [...photos, newPhoto]);
  }

  // Punto 3: Sistema de Likes
  likePhoto(id: number) {
    this.photosSignal.update(photos => 
      photos.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p)
    );
  }

  // Punto 4: Eliminar foto
  deletePhoto(id: number) {
    this.photosSignal.update(photos => photos.filter(p => p.id !== id));
  }
}