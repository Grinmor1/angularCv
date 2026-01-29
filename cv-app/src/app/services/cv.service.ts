import { Injectable, signal } from '@angular/core';
import { CVData, WorkExperience, Certificate, Education } from '../models/cv.model';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private readonly STORAGE_KEY = 'cv-data';

  private initialData: CVData = {
    personalInfo: {
      name: 'Serhii Yaroshevych',
      title: 'Software Engineer',
      email: 'your.email@example.com',
      phone: '+380 XX XXX XXXX',
      location: 'Lviv, Ukraine',
      linkedin: 'https://linkedin.com/in/yourprofile',
      github: 'https://github.com/Grinmor1',
      website: 'https://yourwebsite.com'
    },
    skills: [
      '.NET / C#',
      'Azure Cloud Services',
      'Angular',
      'SQL Server / PostgreSQL',
      'Microservices Architecture',
      'CI/CD',
      'Azure DevOps',
      'Git',
      'Docker',
      'REST APIs',
      'CQRS & Event-Driven Architecture',
      'Redis',
      'RabbitMQ / Azure Service Bus',
      'Unit Testing / Integration Testing'
    ],
    experience: [
      {
        id: '1',
        position: 'Software Engineer',
        company: 'Eleks (DCG Basis Platform)',
        location: 'Lviv, Ukraine',
        startDate: 'Feb. 2022',
        endDate: 'Present',
        description: [
          'Migrated complex financial business logic from legacy Visual Basic to .NET',
          'Optimized data processing job from 1 hour to 1 minute',
          'Designed distributed workflows using Azure Durable Functions',
          'Implemented CI/CD pipelines, conducted technical interviews, mentored developers'
        ]
      },
      {
        id: '2',
        position: 'Back-end Developer',
        company: 'Reenbit (Cloudbooking)',
        location: 'Lviv, Ukraine',
        startDate: 'May 2021',
        endDate: 'Feb. 2022',
        description: [
          'Modernized legacy booking systems into cloud solutions',
          'Implemented Azure Cognitive Search for fast user search across ~5000 records',
          'Developed microservice for email notifications using SendGrid and Azure Service Bus'
        ]
      },
      {
        id: '3',
        position: 'Back-end Developer',
        company: 'Reenbit (Eclou)',
        location: 'Lviv, Ukraine',
        startDate: 'Mar. 2021',
        endDate: 'May 2021',
        description: [
          'Built marketplace platform for natural resources trading using CQRS and Mediator patterns',
          'Focus on performance optimization and asynchronous messaging'
        ]
      },
      {
        id: '4',
        position: 'Full-Stack Developer',
        company: 'Qualified Consulting (Warehouse App)',
        location: 'Lviv, Ukraine',
        startDate: 'Oct. 2020',
        endDate: 'Mar. 2021',
        description: [
          'Developed worker time and productivity tracking systems end-to-end'
        ]
      },
      {
        id: '5',
        position: 'Full-Stack Developer',
        company: 'Qualified Consulting (IKEA Belarus)',
        location: 'Lviv, Ukraine',
        startDate: 'Jul. 2020',
        endDate: 'Oct. 2020',
        description: [
          'Launched e-commerce platform using Azure Blob Storage, CDN, and WebJobs'
        ]
      },
      {
        id: '6',
        position: 'Software Engineer',
        company: 'Epam Systems (Refinitiv)',
        location: 'Lviv, Ukraine',
        startDate: 'Jan. 2020',
        endDate: 'Jun. 2020',
        description: [
          'Extended services with WCF APIs and AWS cloud architecture'
        ]
      },
      {
        id: '7',
        position: 'Software Engineer',
        company: 'Schlumberger',
        location: 'Lviv, Ukraine',
        startDate: 'Jun. 2019',
        endDate: 'Jan. 2020',
        description: [
          'Modernized business applications by adding API endpoints and integrating Redis caching'
        ]
      },
      {
        id: '8',
        position: 'Software Engineer',
        company: 'IntenseLab',
        location: 'Lviv, Ukraine',
        startDate: 'Feb. 2018',
        endDate: 'May 2019',
        description: [
          'Developed full-stack trading systems using FIX protocol and reactive patterns'
        ]
      }
    ],
    certificates: [
      {
        id: '1',
        name: 'GitHub Copilot Fundamentals',
        issuer: 'GitHub',
        date: 'June 2025'
      }
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Computer Science',
        institution: 'Your University',
        location: 'Lviv, Ukraine',
        startDate: '2014',
        endDate: '2018',
        description: 'Computer Science and Software Engineering'
      }
    ]
  };

  cvData = signal<CVData>(this.loadData());

  constructor() {}

  private loadData(): CVData {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored CV data:', e);
        return this.initialData;
      }
    }
    return this.initialData;
  }

  private saveData(data: CVData): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  updatePersonalInfo(info: Partial<CVData['personalInfo']>): void {
    const current = this.cvData();
    const updated = {
      ...current,
      personalInfo: { ...current.personalInfo, ...info }
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  updateSkills(skills: string[]): void {
    const current = this.cvData();
    const updated = { ...current, skills };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  addExperience(experience: WorkExperience): void {
    const current = this.cvData();
    const updated = {
      ...current,
      experience: [...current.experience, experience]
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  updateExperience(id: string, experience: Partial<WorkExperience>): void {
    const current = this.cvData();
    const updated = {
      ...current,
      experience: current.experience.map(exp =>
        exp.id === id ? { ...exp, ...experience } : exp
      )
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  deleteExperience(id: string): void {
    const current = this.cvData();
    const updated = {
      ...current,
      experience: current.experience.filter(exp => exp.id !== id)
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  addCertificate(certificate: Certificate): void {
    const current = this.cvData();
    const updated = {
      ...current,
      certificates: [...current.certificates, certificate]
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  updateCertificate(id: string, certificate: Partial<Certificate>): void {
    const current = this.cvData();
    const updated = {
      ...current,
      certificates: current.certificates.map(cert =>
        cert.id === id ? { ...cert, ...certificate } : cert
      )
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  deleteCertificate(id: string): void {
    const current = this.cvData();
    const updated = {
      ...current,
      certificates: current.certificates.filter(cert => cert.id !== id)
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  addEducation(education: Education): void {
    const current = this.cvData();
    const updated = {
      ...current,
      education: [...current.education, education]
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  updateEducation(id: string, education: Partial<Education>): void {
    const current = this.cvData();
    const updated = {
      ...current,
      education: current.education.map(edu =>
        edu.id === id ? { ...edu, ...education } : edu
      )
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  deleteEducation(id: string): void {
    const current = this.cvData();
    const updated = {
      ...current,
      education: current.education.filter(edu => edu.id !== id)
    };
    this.cvData.set(updated);
    this.saveData(updated);
  }

  resetToDefaults(): void {
    this.cvData.set(this.initialData);
    this.saveData(this.initialData);
  }
}
