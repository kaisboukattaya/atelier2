import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Updateproduit } from './updateproduit';

describe('Updateproduit', () => {
  let component: Updateproduit;
  let fixture: ComponentFixture<Updateproduit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Updateproduit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Updateproduit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
