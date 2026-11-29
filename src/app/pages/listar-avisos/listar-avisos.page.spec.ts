import type { ComponentFixture} from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';

import { routes } from '../../app.routes';

import { ListarAvisosPage } from './listar-avisos.page';

describe('ListarAvisosPage', () => {
  let component: ListarAvisosPage;
  let fixture: ComponentFixture<ListarAvisosPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideIonicAngular(), provideRouter(routes)],
    });
    fixture = TestBed.createComponent(ListarAvisosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
