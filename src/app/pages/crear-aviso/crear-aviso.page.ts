import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, type FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonIcon,
  IonImg,
} from '@ionic/angular';

import { AvisosService } from '../../services/avisos.service';

// Página con el formulario para crear un aviso
@Component({
  selector: 'app-crear-aviso',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonIcon,
    IonImg,
  ],
  templateUrl: './crear-aviso.page.html',
})
export class CrearAvisoPage {
  private fb = inject(FormBuilder);
  private avisosService = inject(AvisosService);
  private router = inject(Router);

  // Formulario reactivo: todos los campos son obligatorios
  formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required, Validators.minLength(20)]],
    foto: ['', [Validators.required]],
  });

  // Accesos rápidos a los controles para usarlos en la plantilla
  get titulo(): FormControl<string> {
    return this.formulario.controls.titulo;
  }

  get descripcion(): FormControl<string> {
    return this.formulario.controls.descripcion;
  }

  get foto(): FormControl<string> {
    return this.formulario.controls.foto;
  }

  // Captura una fotografía con el plugin de cámara
  async tomarFoto(): Promise<void> {
    try {
      const imagen = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt, // Permite elegir cámara o galería
        width: 800,                  // Ancho máximo en píxeles para reducir el peso
        height: 800,                 // Alto máximo; mantiene la proporción
        quality: 70,                 // Calidad JPEG
        correctOrientation: true,    // Corrige la rotación de fotos de celular
        allowEditing: false,
      });

      this.formulario.controls.foto.setValue(imagen.dataUrl ?? '');
    } catch (error) {
      console.error('No se pudo capturar la fotografía:', error);
    }
  }

  // Valida y guarda el aviso; la fecha la asigna el servicio
  async guardar(): Promise<void> {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched(); // Muestra los mensajes de error
      return;
    }

    const { titulo, descripcion, foto } = this.formulario.getRawValue();

    await this.avisosService.crearAviso({
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      foto,
    });

    this.formulario.reset();
    await this.router.navigateByUrl('/avisos');
  }
}
