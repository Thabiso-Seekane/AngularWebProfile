import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Project } from '../_models/Project';
import { Tag } from '../_models/Tag';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule, MatDialogTitle, MatDialogContent, MatDialogActions, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data.project.name }}</h2>
    <mat-dialog-content>
      <p>{{ data.project.summary }}</p>
      <div class="flex flex-wrap gap-2 mt-4">
        <span *ngFor="let tag of data.project.tags" class="bg-blue-500 text-white text-sm px-3 py-1 rounded-full" [style.background-color]="tag.color">{{tag.toString()}}</span>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="closeModal()">Close</button>
    </mat-dialog-actions>
  `,
})
export class ProjectModalComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: {project: Project},
    private dialogRef: MatDialogRef<ProjectModalComponent>
  ) {}

  closeModal() {
    this.dialogRef.close();
  }
}

