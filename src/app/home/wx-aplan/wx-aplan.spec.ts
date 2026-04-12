import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WxAplan } from './wx-aplan';

describe('WxAplan', () => {
  let component: WxAplan;
  let fixture: ComponentFixture<WxAplan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WxAplan],
    }).compileComponents();

    fixture = TestBed.createComponent(WxAplan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
