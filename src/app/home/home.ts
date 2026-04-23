import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { ProjectCard } from '../project-card/project-card';
import { Project } from '../_models/Project';
import { Projects } from '../_services/projects';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  projects: Project[] = [];

  constructor(private titleService: Title, private projectsService: Projects){
    this.titleService.setTitle('Thabiso Seekane - Home');
  }

  ngOnInit() {
    this.projects = this.projectsService.GetProjects();
  }
}

