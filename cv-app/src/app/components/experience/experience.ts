import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { CvService } from '../../services/cv.service';
import { WorkExperience } from '../../models/cv.model';

@Component({
  selector: 'app-experience',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatExpansionModule
  ],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  cvService = inject(CvService);
  editingId = signal<string | null>(null);
  editedExperience = signal<WorkExperience | null>(null);

  get experience() {
    return this.cvService.cvData().experience;
  }

  startEdit(exp: WorkExperience): void {
    this.editedExperience.set({ ...exp });
    this.editingId.set(exp.id);
  }

  saveEdit(): void {
    const edited = this.editedExperience();
    if (edited) {
      this.cvService.updateExperience(edited.id, edited);
      this.editingId.set(null);
      this.editedExperience.set(null);
    }
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.editedExperience.set(null);
  }

  addDescriptionLine(): void {
    const edited = this.editedExperience();
    if (edited) {
      this.editedExperience.set({
        ...edited,
        description: [...edited.description, '']
      });
    }
  }

  removeDescriptionLine(index: number): void {
    const edited = this.editedExperience();
    if (edited) {
      this.editedExperience.set({
        ...edited,
        description: edited.description.filter((_, i) => i !== index)
      });
    }
  }

  updateDescriptionLine(index: number, value: string): void {
    const edited = this.editedExperience();
    if (edited) {
      const newDescription = [...edited.description];
      newDescription[index] = value;
      this.editedExperience.set({
        ...edited,
        description: newDescription
      });
    }
  }
}
