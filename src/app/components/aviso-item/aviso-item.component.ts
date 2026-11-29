import { DatePipe, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonButton, IonIcon, IonImg, IonItem, IonLabel } from '@ionic/angular';

import type { Aviso } from '../../models/aviso';

// Componente que muestra un aviso y notifica al padre cuando se pide eliminarlo
@Component({
  selector: 'app-aviso-item',
  standalone: true,
  imports: [NgIf, IonItem, IonLabel, IonImg, IonButton, IonIcon, DatePipe],
  templateUrl: './aviso-item.component.html',
  styleUrls: ['./aviso-item.component.scss'],
})
export class AvisoItemComponent {
  // Aviso que recibe desde el componente padre
  @Input() aviso!: Aviso;

  // Emite el id del aviso cuando el usuario pulsa eliminar
  @Output() eliminar = new EventEmitter<string>();

  // Manejador del click en el botón de eliminar
  onEliminarClick(): void {
    this.eliminar.emit(this.aviso.id);
  }
}
