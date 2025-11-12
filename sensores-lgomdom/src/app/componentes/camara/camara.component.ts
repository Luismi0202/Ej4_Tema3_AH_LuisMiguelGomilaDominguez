import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource, PermissionStatus } from '@capacitor/camera';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'; // Importa IonicModule

@Component({
  selector: 'app-camara',
  templateUrl: './camara.component.html',
  styleUrls: ['./camara.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule] // Añade IonicModule y CommonModule
})
export class CamaraComponent {

  public photo: SafeResourceUrl | undefined;
  public error: string | undefined;

  constructor(private sanitizer: DomSanitizer) { }

  async tomarFoto() {
    this.error = undefined; // Limpiar errores previos

    try {
      // 1. Verificar permisos de la cámara
      const permStatus: PermissionStatus = await Camera.checkPermissions();

      // 2. Si los permisos son denegados, informar al usuario
      if (permStatus.camera === 'denied') {
        this.error = 'Permiso de cámara denegado. Por favor, actívalo en los ajustes de la aplicación.';
        return;
      }

      // 3. Si no se han solicitado, pedirlos
      if (permStatus.camera === 'prompt') {
        const requestStatus: PermissionStatus = await Camera.requestPermissions();
        if (requestStatus.camera !== 'granted') {
          this.error = 'No se ha concedido el permiso para usar la cámara.';
          return;
        }
      }

      // 4. Si los permisos están concedidos, tomar la foto
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl, // Cambiado a DataUrl para mejor compatibilidad
        source: CameraSource.Camera // Abre la cámara directamente
      });

      if (image.dataUrl) {
        // Usamos directamente la dataUrl que ya viene en formato base64
        this.photo = this.sanitizer.bypassSecurityTrustResourceUrl(image.dataUrl);
      }

    } catch (e: any) {
      // Capturar errores, como cuando el usuario cancela la cámara
      console.error('Error al tomar la foto', e);
      this.error = 'No se pudo tomar la foto. Inténtalo de nuevo.';
    }
  }
}