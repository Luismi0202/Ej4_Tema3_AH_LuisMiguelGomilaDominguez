import { WebPlugin } from '@capacitor/core';
import { CameraPlugin, PermissionStatus, ImageOptions, GalleryPhotos, CameraPluginPermissions } from '@capacitor/camera';

class CameraPluginWeb extends WebPlugin implements CameraPlugin {
  async getPhoto(options: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';

      if (options.source === 'CAMERA') {
        input.capture = 'environment';
      }

      input.addEventListener('change', (event: any) => {
        const file = event.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            resolve({
              webPath: e.target.result,
              format: file.type.split('/')[1] || 'jpeg',
            });
          };
          reader.onerror = (e) => {
            reject(e);
          };
          reader.readAsDataURL(file);
        } else {
          reject('No file chosen');
        }
      });

      input.click();
    });
  }

  // --- MÉTODOS AÑADIDOS PARA CUMPLIR LA INTERFAZ ---

  async pickImages(_options: ImageOptions): Promise<GalleryPhotos> {
    throw this.unimplemented('Not implemented on web.');
  }

  async pickLimitedLibraryPhotos(): Promise<GalleryPhotos> {
    throw this.unimplemented('Not implemented on web.');
  }

  async getLimitedLibraryPhotos(): Promise<GalleryPhotos> {
    throw this.unimplemented('Not implemented on web.');
  }

  async checkPermissions(): Promise<PermissionStatus> {
    return Promise.resolve({ camera: 'granted', photos: 'granted' });
  }

  async requestPermissions(_permissions?: CameraPluginPermissions): Promise<PermissionStatus> {
    return Promise.resolve({ camera: 'granted', photos: 'granted' });
  }
}

import { registerPlugin } from '@capacitor/core';
registerPlugin('Camera', {
  web: new CameraPluginWeb(),
});