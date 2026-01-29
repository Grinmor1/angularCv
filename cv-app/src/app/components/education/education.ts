import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatListModule } from '@angular/material/list';
import { CvService } from '../../services/cv.service';
import { Education as EducationModel } from '../../models/cv.model';

@Component({
  selector: 'app-education',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatListModule
  ],
  templateUrl: './education.html',
  styleUrl: './education.scss',
})
export class Education {
  cvService = inject(CvService);
  editingId = signal<string | null>(null);
  editedEducation = signal<EducationModel | null>(null);

  get education() {
    return this.cvService.cvData().education;
  }

  startEdit(edu: EducationModel): void {
    this.editedEducation.set({ ...edu });
    this.editingId.set(edu.id);
  }

  saveEdit(): void {
    const edited = this.editedEducation();
    if (edited) {
      this.cvService.updateEducation(edited.id, edited);
      this.editingId.set(null);
      this.editedEducation.set(null);
    }
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.editedEducation.set(null);
  }
}
