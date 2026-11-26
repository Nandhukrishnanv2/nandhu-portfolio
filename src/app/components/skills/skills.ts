import { Component } from '@angular/core';

interface SkillGroup { title: string; icon: string; skills: string[]; }

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  groups: SkillGroup[] = [
    { title: 'Programming Languages', icon: '</>', skills: ['C', 'C#', 'Python', 'Java', 'JavaScript', 'TypeScript'] },
    { title: '.NET Technologies', icon: '.N', skills: ['ASP.NET Core', 'ASP.NET MVC', 'Web API', 'Entity Framework Core'] },
    { title: 'Frontend Development', icon: 'UI', skills: ['Angular', 'AngularJS', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Bootstrap'] },
    { title: 'Databases', icon: 'DB', skills: ['Microsoft SQL Server', 'MySQL', 'Cassandra'] },
    { title: 'API & Development Concepts', icon: '{}', skills: ['REST APIs', 'Swagger / OpenAPI', 'Postman', 'JSON', 'MVC Architecture', 'Object-Oriented Programming', 'CRUD Operations', 'API Integration', 'SDLC'] },
    { title: 'AI & Generative AI', icon: 'AI', skills: ['Generative AI', 'Gemini API', 'OpenAI API', 'AI Application Integration'] },
    { title: 'Development Tools', icon: '⚙', skills: ['Visual Studio', 'VS Code', 'Git', 'GitHub'] },
  ];
}
