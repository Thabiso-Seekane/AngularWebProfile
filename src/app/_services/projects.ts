import { Injectable } from '@angular/core';
import { Project } from '../_models/Project';
import { Tag } from '../_models/Tag';

@Injectable({
  providedIn: 'root',
})
export class Projects {
  projects: Project[] = [
      {
        id: 1,
        name: 'Angular App',
        summary: 'Full stack Angular application this is a personal project.',
        description: 'Built with Angular and Node.js',
        projectLink: 'https://example.com',
        tags: [Tag.ANGULAR, Tag.NODEJS],
        pictures: ['/angular-icon-logo.png']
      },
      {
        id: 2,
        name: 'Python Project',
        summary: 'Project that analyzes stock markets data and makes sure it brings back live data.',
        description: 'Pycharm and Json data.',
        projectLink: '',
        tags: [Tag.PYTHON],
        pictures: ['/python-logo.png']
      },
      {
        id: 3,
        name: 'Java Backend',
        summary: 'Web App developed in java that tracks different modes of transports',
        description: ' built using Java & Spring Boot Java API',
        projectLink: 'https://example.com',
        tags: [Tag.JAVA],
        pictures: ['/java-logo.png']
      }
    ];

    constructor() {}

    GetProjects(){
      return this.projects;
    }
    GetProjectsById(id: number) : Project{
      let project = this.projects.find(project => project.id === id);

      if(project === undefined){
        throw new TypeError('There is no projects that match the id: ' + id);
      }

      return project;
    }
}
