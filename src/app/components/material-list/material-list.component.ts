import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Material, MaterialService } from '../../services/material.service';
import { AuthService, User } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-material-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './material-list.component.html',
  styleUrl: './material-list.component.scss'
})
export class MaterialListComponent implements OnInit {

  materials: Material[] = [];

  me: User | null = null;

  editingMaterialId: string | null = null;
  editModel: Partial<Material> = {};

  loading = false;
  errorMessage: string | null = null;

  constructor(
    private readonly materialService: MaterialService,
    private readonly authService: AuthService,
    private readonly userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadMe();
    this.loadMaterials();
  }

  private loadMe(): void {
    // If we already have it in memory (e.g., right after login), reuse it.
    const cached = this.authService.getCurrentUser();
    if (cached) {
      this.me = cached;
      return;
    }

    // Otherwise fetch via GET /me (requires a valid token).
    this.userService.getMe().subscribe({
      next: (user) => (this.me = user),
      error: () => {
        // Not fatal for listing materials; it just means owner-only actions won't show.
        this.me = null;
      }
    });
  }

  private loadMaterials(): void {
    this.loading = true;
    this.errorMessage = null;

    this.materialService.listAll().subscribe({
      next: (res) => {
        this.materials = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load materials.';
      }
    });
  }

  isOwner(m: Material): boolean {
    const myId = this.me?.id;
    if (!myId) return false;

    // API returns both posted_by (string user id) and posted_by_user (object with id).
    return m.posted_by === myId || m.posted_by_user?.id === myId;
  }

  startEdit(m: Material): void {
    this.editingMaterialId = m.id;
    // Copy only editable fields
    this.editModel = {
      title: m.title,
      url: m.url,
      description: m.description,
      course_code: m.course_code,
      course_name: m.course_name,
      professor: m.professor,
      semester: m.semester
    };
  }

  cancelEdit(): void {
    this.editingMaterialId = null;
    this.editModel = {};
  }

  saveEdit(materialId: string): void {
    this.errorMessage = null;

    this.materialService.update(materialId, this.editModel).subscribe({
      next: (updated) => {
        const idx = this.materials.findIndex((x) => x.id === materialId);
        if (idx >= 0) this.materials[idx] = updated;
        this.cancelEdit();
      },
      error: () => {
        this.errorMessage = 'Failed to update material.';
      }
    });
  }

  deleteMaterial(materialId: string): void {
    this.errorMessage = null;

    const ok = confirm('Delete this material? This cannot be undone.');
    if (!ok) return;

    this.materialService.delete(materialId).subscribe({
      next: () => {
        this.materials = this.materials.filter((x) => x.id !== materialId);
      },
      error: () => {
        this.errorMessage = 'Failed to delete material.';
      }
    });
  }
}
