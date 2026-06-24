import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-email-details',
  imports: [CommonModule],
  templateUrl: './email-details.html',
  styleUrl: './email-details.scss',
})
export class EmailDetails {

  attachment = [
  'images/image1.png',
  'images/image2.png',
  'images/image3.png',
  'images/image4.png'
];
  selectedImages: string[] = [];

  onFileSelect(event: any) {

    const files = event.target.files;

    for (let i = 0; i < files.length; i++) {

      const file = files[i];

      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.selectedImages.push(e.target.result);
      };

      reader.readAsDataURL(file);
    }
  }

download() {
  this.attachment.forEach(image => {
    const link = document.createElement('a');
    link.href = image;
    link.download = image.split('/').pop() || '';
    link.click();
  });
}
}
