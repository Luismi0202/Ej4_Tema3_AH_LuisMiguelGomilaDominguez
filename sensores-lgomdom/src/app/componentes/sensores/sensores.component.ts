import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Motion } from '@capacitor/motion';
import { Torch } from '@capawesome/capacitor-torch';

@Component({
  selector: 'app-sensores',
  templateUrl: './sensores.component.html',
  styleUrls: ['./sensores.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class SensoresComponent implements OnInit {
  // Valores de los sensores
  acelerometro = { x: 0, y: 0, z: 0 };
  humedad = { value: 0 };
  luz = { value: 0 };

  // Umbral de luminosidad para activar el evento
  private UMBRAL_LUZ = 10;
  private linternaActivada = false;

  // Evento que se enviará al componente padre
  @Output() luzBaja = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit() {
    this.activarSensores();
  }

  async activarSensores() {
    // Acelerómetro
    try {
      await Motion.addListener('accel', (event) => {
        this.acelerometro = {
          x: event.acceleration.x,
          y: event.acceleration.y,
          z: event.acceleration.z
        };
      });
    } catch (e) {
      console.error('Error al iniciar el acelerómetro', e);
    }

    // Sensor de humedad (no disponible directamente en Capacitor Motion)
    // Este sensor no está disponible en la API estándar de Capacitor
    console.warn('Sensor de humedad no disponible en Capacitor Motion API');

    // Sensor de luminosidad (simulado con valores de ejemplo)
    // La API de luminosidad no está disponible directamente en Capacitor
    // Podrías usar un plugin de terceros o simular los valores
    console.warn('Sensor de luz no disponible directamente. Usando valores simulados.');
    
    // Simulación de cambios de luminosidad para demostración
    setInterval(() => {
      // Simular cambios de luz aleatorios entre 0 y 20
      this.luz.value = Math.random() * 20;
      this.evaluarLuminosidad(this.luz.value);
    }, 3000);
  }

  async evaluarLuminosidad(valorLuz: number) {
    // Si la luz baja del umbral y la linterna no está ya encendida
    if (valorLuz < this.UMBRAL_LUZ && !this.linternaActivada) {
      try {
        await Torch.enable();
        this.linternaActivada = true;
        this.luzBaja.emit(true); // Avisamos al padre
      } catch (e) {
        console.error('Error al encender la linterna', e);
      }
    }
    // Si la luz sube del umbral y la linterna está encendida
    else if (valorLuz >= this.UMBRAL_LUZ && this.linternaActivada) {
      try {
        await Torch.disable();
        this.linternaActivada = false;
        this.luzBaja.emit(false); // Avisamos al padre
      } catch (e) {
        console.error('Error al apagar la linterna', e);
      }
    }
  }
}