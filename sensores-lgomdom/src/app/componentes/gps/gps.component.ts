import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Geolocation, Position } from '@capacitor/geolocation';

@Component({
  selector: 'app-gps',
  templateUrl: './gps.component.html',
  styleUrls: ['./gps.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class GpsComponent implements OnInit, OnDestroy {
  
  latitud: number | null = null;
  longitud: number | null = null;
  errorGps: string | null = null;
  private watchId: string | null = null;

  constructor() { }

  ngOnInit() {
    this.iniciarWatchPosition();
  }

  async iniciarWatchPosition() {
    try {
      // Pedimos permiso y empezamos a "observar" la posición
      this.watchId = await Geolocation.watchPosition({
        enableHighAccuracy: true, // Buscamos la máxima precisión
        timeout: 30000
      }, (position, err) => {
        if (err) {
          this.errorGps = `Error al obtener la ubicación: ${err.message}`;
          this.latitud = null;
          this.longitud = null;
          return;
        }

        if (position) {
          // Actualizamos las variables con las nuevas coordenadas
          this.latitud = position.coords.latitude;
          this.longitud = position.coords.longitude;
          this.errorGps = null; // Limpiamos cualquier error previo
        }
      });
    } catch (e: any) {
      this.errorGps = `No se pudo iniciar el servicio de geolocalización: ${e.message}`;
    }
  }

  // Es MUY importante limpiar el "watch" cuando el componente se destruye
  // para evitar consumo innecesario de batería y memoria.
  ngOnDestroy() {
    if (this.watchId) {
      Geolocation.clearWatch({ id: this.watchId });
    }
  }
}