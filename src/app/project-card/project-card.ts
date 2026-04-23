import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../_models/Project';
import { MatDialog } from '@angular/material/dialog';
import { ProjectModalComponent } from '../project-modal/project-modal';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  @Input() project: Project = {} as Project;
  private dialog = inject(MatDialog);

  OpenProjectModal() {

    this.dialog.open(ProjectModalComponent, {
      width: '500px',
      data: { project: this.project }
    });
  }
}

