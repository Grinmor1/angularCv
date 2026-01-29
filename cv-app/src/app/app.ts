import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Skills } from './components/skills/skills';
import { Experience } from './components/experience/experience';
import { Certificates } from './components/certificates/certificates';
import { Education } from './components/education/education';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Skills,
    Experience,
    Certificates,
    Education
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Serhii Yaroshevych - CV');
}
