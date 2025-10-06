import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detailproduit } from './detailproduit';

describe('Detailproduit', () => {
  let component: Detailproduit;
  let fixture: ComponentFixture<Detailproduit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Detailproduit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detailproduit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
