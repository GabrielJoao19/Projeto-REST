import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscaFilmes } from './busca-filmes';

describe('BuscaFilmes', () => {
  let component: BuscaFilmes;
  let fixture: ComponentFixture<BuscaFilmes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscaFilmes],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscaFilmes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
