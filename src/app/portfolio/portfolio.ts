import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ProjectCard } from '../project-card/project-card';
import { Project } from '../_models/Project';
import { Projects } from '../_services/projects';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, ProjectCard],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio implements OnInit {
  projects = {} as Project[];

  constructor(private titleService: Title, private projectsService: Projects) {
    this.titleService.setTitle('Thabiso Seekane - Portfolio');
  }

  ngOnInit() {
    this.projects = this.projectsService.GetProjects();
  }
}

