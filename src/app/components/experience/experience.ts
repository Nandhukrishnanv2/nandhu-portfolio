import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experiences = [
    {
      position: 'Web Developer Intern',
      company: 'ShellSquare Software',
      duration: 'August 2026 – November 2026',
      current: false,
      responsibilities: [
        'Worked on web application development and frontend/backend integration.',
        'Developed and maintained application components using modern web technologies.',
        'Gained practical experience in website development, debugging, and testing.',
        'Collaborated with team members to implement features and improve functionality.',
      ],
    },

    {
      position: 'Full Stack .NET Developer Intern',
      company: 'Quest Innovative Solutions Pvt. Ltd.',
      duration: 'November 2025 – August 2026 ',
      current: false,
      responsibilities: [
        'Working on full-stack web application development using C#, ASP.NET Core, ASP.NET MVC, Web API, Angular, and SQL Server.',
        'Developed backend modules and business logic using ASP.NET Core and MVC architecture.',
        'Used Entity Framework Core for database connectivity, entity mapping, data access, and CRUD operations.',
        'Developed and integrated RESTful Web APIs and documented endpoints using Swagger/OpenAPI and Postman.',
        'Built Angular components and integrated backend APIs with JSON responses and data binding.',
        'Used SQL Server, Git, GitHub, debugging, testing, and integrated Generative AI APIs for intelligent processing.',
      ],
    },
    
  ];
}
