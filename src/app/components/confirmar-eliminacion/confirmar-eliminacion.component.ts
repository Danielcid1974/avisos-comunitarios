import { Component, Input, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  ModalController,
} from '@ionic/angular';

// Modal que pide confirmación antes de eliminar una publicación
@Component({
  selector: 'app-confirmar-eliminacion',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton],
  templateUrl: './confirmar-eliminacion.component.html',
})
export class ConfirmarEliminacionComponent {
  // Mensaje que se muestra en el modal, recibido desde quien lo abre
  @Input() mensaje = '¿Deseas continuar?';

  private modalCtrl = inject(ModalController);

  // Cierra el modal devolviendo true: el usuario confirma
  confirmar(): void {
    this.modalCtrl.dismiss(true);
  }

  // Cierra el modal devolviendo false: el usuario cancela
  cancelar(): void {
    this.modalCtrl.dismiss(false);
  }
}
