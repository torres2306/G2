import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OtrapaginaPage } from './otrapagina.page';

describe('OtrapaginaPage', () => {
  let component: OtrapaginaPage;
  let fixture: ComponentFixture<OtrapaginaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OtrapaginaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
