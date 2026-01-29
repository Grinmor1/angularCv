import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CvService } from '../../services/cv.service';
import { PersonalInfo } from '../../models/cv.model';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  cvService = inject(CvService);
  isEditing = signal(false);
  editedInfo = signal<PersonalInfo>({ name: '' });

  get personalInfo() {
    return this.cvService.cvData().personalInfo;
  }

  startEdit(): void {
    this.editedInfo.set({ ...this.personalInfo });
    this.isEditing.set(true);
  }

  saveEdit(): void {
    this.cvService.updatePersonalInfo(this.editedInfo());
    this.isEditing.set(false);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
  }
}
