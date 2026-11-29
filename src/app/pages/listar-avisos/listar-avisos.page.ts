import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonList,
  ModalController,
} from '@ionic/angular';

import { AvisoItemComponent } from '../../components/aviso-item/aviso-item.component';
import { ConfirmarEliminacionComponent } from '../../components/confirmar-eliminacion/confirmar-eliminacion.component';
import type { Aviso } from '../../models/aviso';
import { AvisosService } from '../../services/avisos.service';

// Página que lista los avisos creados por el usuario
@Component({
  selector: 'app-listar-avisos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonList,
    AvisoItemComponent,
  ],
  templateUrl: './listar-avisos.page.html',
})
export class ListarAvisosPage {
  // Lista de avisos mostrada en la vista
  avisos: Aviso[] = [];

  private avisosService = inject(AvisosService);
  private modalCtrl = inject(ModalController);
  private cdRef = inject(ChangeDetectorRef);

  // Ionic llama este método cada vez que la página se vuelve visible,
  // así la lista se actualiza al volver desde el formulario
  async ionViewWillEnter(): Promise<void> {
    await this.cargarAvisos();
  }

  // Carga los avisos desde el servicio
  async cargarAvisos(): Promise<void> {
    this.avisos = await this.avisosService.obtenerAvisos();
    // Ionic marca la vista para revisar ANTES de que esta promesa termine
    // (ionViewWillEnter es async), así que hay que forzar el repintado
    // nosotros mismos una vez que los datos ya están listos.
    this.cdRef.detectChanges();
  }

  // Abre el modal de confirmación y elimina solo si el usuario confirma
  async pedirEliminacion(idAviso: string): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: ConfirmarEliminacionComponent,
      componentProps: {
        mensaje: '¿Seguro que deseas eliminar esta publicación?',
      },
    });

    await modal.present();

    const { data } = await modal.onDidDismiss<boolean>();

    if (data === true) {
      await this.avisosService.eliminarAviso(idAviso);
      await this.cargarAvisos();
    }
  }
}
