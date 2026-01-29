import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-skills',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  cvService = inject(CvService);
  isEditing = signal(false);
  editedSkills = signal<string[]>([]);
  newSkill = signal('');

  get skills() {
    return this.cvService.cvData().skills;
  }

  startEdit(): void {
    this.editedSkills.set([...this.skills]);
    this.isEditing.set(true);
  }

  saveEdit(): void {
    this.cvService.updateSkills(this.editedSkills());
    this.isEditing.set(false);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
    this.newSkill.set('');
  }

  addSkill(): void {
    const skill = this.newSkill().trim();
    if (skill && !this.editedSkills().includes(skill)) {
      this.editedSkills.update(skills => [...skills, skill]);
      this.newSkill.set('');
    }
  }

  removeSkill(index: number): void {
    this.editedSkills.update(skills => skills.filter((_, i) => i !== index));
  }
}
