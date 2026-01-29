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
import { Certificate } from '../../models/cv.model';

@Component({
  selector: 'app-certificates',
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
  templateUrl: './certificates.html',
  styleUrl: './certificates.scss',
})
export class Certificates {
  cvService = inject(CvService);
  editingId = signal<string | null>(null);
  editedCertificate = signal<Certificate | null>(null);

  get certificates() {
    return this.cvService.cvData().certificates;
  }

  startEdit(cert: Certificate): void {
    this.editedCertificate.set({ ...cert });
    this.editingId.set(cert.id);
  }

  saveEdit(): void {
    const edited = this.editedCertificate();
    if (edited) {
      this.cvService.updateCertificate(edited.id, edited);
      this.editingId.set(null);
      this.editedCertificate.set(null);
    }
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.editedCertificate.set(null);
  }
}
