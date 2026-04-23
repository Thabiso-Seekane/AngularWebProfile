import { Component, Renderer2, NO_ERRORS_SCHEMA } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, MatExpansionModule],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
  schemas: [NO_ERRORS_SCHEMA],
})
export class Resume {
    constructor(private titleService: Title, private renderer: Renderer2){
    this.titleService.setTitle('Thabiso Seekane - Resume');
  }

  DownloadFile() {
    const link = this.renderer.createElement('a');
    link.setAttribute('href', '/Thabiso_Resume.pdf');
    link.setAttribute('download', 'Thabiso_Resume.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

