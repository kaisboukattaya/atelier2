import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ajouterproduit } from './ajouterproduit';

describe('Ajouterproduit', () => {
  let component: Ajouterproduit;
  let fixture: ComponentFixture<Ajouterproduit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ajouterproduit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ajouterproduit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
