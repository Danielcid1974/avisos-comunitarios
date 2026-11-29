import type { ComponentFixture} from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { AvisoItemComponent } from './aviso-item.component';

describe('AvisoItemComponent', () => {
  let component: AvisoItemComponent;
  let fixture: ComponentFixture<AvisoItemComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AvisoItemComponent);
    component = fixture.componentInstance;
    component.aviso = {
      id: '1',
      titulo: 'Aviso de prueba',
      descripcion: 'Descripción de prueba con más de veinte caracteres.',
      fecha: new Date().toISOString(),
      foto: '',
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
