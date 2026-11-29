import type { ComponentFixture} from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { provideIonicAngular } from '@ionic/angular';

import { ConfirmarEliminacionComponent } from './confirmar-eliminacion.component';

describe('ConfirmarEliminacionComponent', () => {
  let component: ConfirmarEliminacionComponent;
  let fixture: ComponentFixture<ConfirmarEliminacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideIonicAngular()],
    });
    fixture = TestBed.createComponent(ConfirmarEliminacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
