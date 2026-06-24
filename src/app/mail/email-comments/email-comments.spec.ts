import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailComments } from './email-comments';

describe('EmailComments', () => {
  let component: EmailComments;
  let fixture: ComponentFixture<EmailComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailComments],
    }).compileComponents();

    fixture = TestBed.createComponent(EmailComments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
