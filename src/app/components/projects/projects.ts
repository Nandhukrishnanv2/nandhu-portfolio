import { Component } from '@angular/core';

interface Project { title: string; description: string; technologies: string[]; cover: string; screenshots: string[]; features: string[]; repository?: string; }

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  selectedProject: Project | null = null;
  projects: Project[] = [
    { title: 'Indoor Plant Renting & Selling Platform', description: 'A full-stack platform for renting and selling indoor plants, with product management, rental workflows, customer management, and administrative functionality.', technologies: ['ASP.NET MVC', 'C#', 'SQL Server', 'Entity Framework', 'Bootstrap'], cover: '/images/projects/plant-platform/plant.png', screenshots: ['/images/projects/plant-platform/plant.png','/images/projects/plant-platform/.png','/images/projects/plant-platform/.png'], features: ['Product listings and plant categories', 'Pricing and stock availability', 'Rental duration and purchase workflows', 'Customer, order, and product management', 'CRUD operations and SQL Server integration', 'Responsive Razor UI with Bootstrap', 'Authentication and role-based access'] },
    { title: 'AI-Powered News Website', description: 'An AI-powered news platform that collects, summarizes, categorizes, and processes news articles using web scraping and Generative AI APIs.', technologies: ['Python', 'Django', 'Generative AI', 'Web Scraping'], cover: '/images/projects/ai-news/news.png', screenshots: ['/images/projects/ai-news/news.png'], features: ['Automated news collection', 'Generative AI article summaries', 'Article categorization', 'Processed news presentation', 'Django application workflows'] },
    { title: 'Deep Fake Audio Detection', description: 'A machine learning application that identifies synthetic and manipulated speech using audio signal processing and deep learning techniques.', technologies: ['Python', 'TensorFlow', 'Keras', 'Librosa', 'CNN', 'RNN'], cover: '/images/projects/deepfake-detection/audio.png', screenshots: ['/images/projects/deepfake-detection/audio.png','/images/projects/deepfake-detection/audio2.png'], features: ['Audio preprocessing', 'MFCC feature extraction', 'Mel spectrogram analysis', 'CNN and RNN model development', 'Model training and evaluation'] },
  ];

  openDetails(project: Project): void { this.selectedProject = project; document.body.style.overflow = 'hidden'; }
  closeDetails(): void { this.selectedProject = null; document.body.style.overflow = ''; }
}
