import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  education = [
    { degree: 'Master of Computer Applications (MCA)', school: 'Rajiv Gandhi Institute of Technology, Kottayam', period: '2023 – 2025', score: 'CGPA: 7.15', level: 'Postgraduate' },
    { degree: 'Bachelor of Computer Applications (BCA)', school: 'MES Golden Jubilee College, Kottayam', period: '2020 – 2023', score: 'CGPA: 7.24', level: 'Undergraduate' },
    { degree: 'Higher Secondary Education – Computer Science', school: 'MGM NSS HSS, Lakkattoor', period: '2018 – 2020', score: 'Score: 74%', level: 'Secondary' },
  ];
  certificates = [
    { title: 'Database Management Systems', issuer: 'NPTEL', image: '/images/certificates/nptel-logo.png' },
    { title: 'React.js Fundamentals', issuer: 'Udemy', image: '/images/certificates/Udemy-Symbol.png' },
  ];
}
