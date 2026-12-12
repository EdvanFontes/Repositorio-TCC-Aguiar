import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilAlheio } from './perfil-alheio';

describe('PerfilAlheio', () => {
  let component: PerfilAlheio;
  let fixture: ComponentFixture<PerfilAlheio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilAlheio],
    }).compileComponents();

    fixture = TestBed.createComponent(PerfilAlheio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
