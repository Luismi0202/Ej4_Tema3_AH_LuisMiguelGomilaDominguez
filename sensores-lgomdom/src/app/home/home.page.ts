import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { GpsComponent } from '../componentes/gps/gps.component';
import { SensoresComponent } from '../componentes/sensores/sensores.component';
import { CamaraComponent } from '../componentes/camara/camara.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, GpsComponent, SensoresComponent, CamaraComponent],
})
export class HomePage {
  mostrarEureka = false;
  audio: HTMLAudioElement | null = null;

  constructor() {
    // Elige una canción y ponla en la carpeta "assets"
    // Por ejemplo: "assets/audio/mi-cancion.mp3"
    this.audio = new Audio('../assets/audio/final-fantasy-vii.mp3');
  }

  // Esta función será llamada por el componente hijo (Sensores)
  manejarLuzBaja(activar: boolean) {
    this.mostrarEureka = activar;
    if (activar) {
      this.audio?.play();
    } else {
      this.audio?.pause();
    }
  }
}