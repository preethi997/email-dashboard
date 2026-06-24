import { Component, signal } from '@angular/core';
import { EmailCard } from './mail/email-card/email-card';
import { EmailDetails } from './mail/email-details/email-details';
import { Sidebar } from './mail/sidebar/sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ EmailCard, EmailDetails, Sidebar, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mail-assignment-task');
}
