import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-email-card',
  imports: [CommonModule],
  templateUrl: './email-card.html',
  styleUrl: './email-card.scss',
})
export class EmailCard {
  emails=[
    { avatar:'images/user2.png', name:'Sam Miller', subject:'Meeting Reminder', date:'2023-06-01' },
    { avatar:'images/user2.png', name:'Jane Smith', subject:'Project Update', date:'2023-06-02' },
    { avatar:'images/user2.png', name:'Michael Johnson', subject:'Invoice Attached', date:'2023-06-03' },
        { avatar:'images/user2.png', name:'Michael Johnson', subject:'Invoice Attached', date:'2023-06-03' },

  ]
  filteredEmails = [...this.emails];

  search(event: any) {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredEmails = this.emails.filter(email =>
      email.name.toLowerCase().includes(searchTerm) 
  
    );
  }
}
