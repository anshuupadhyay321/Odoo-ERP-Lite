import { Injectable, signal, computed } from '@angular/core';
import { Department } from '../models/department.model';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  private departments = signal<Department[]>(this.loadFromStorage());

  allDepartments = computed(() => this.departments());

  constructor() {
    // If local cache is totally blank, seed a couple default units to start with
    if (this.departments().length === 0) {
      const defaults: Department[] = [
        { id: 'dept-it', name: 'IT Engineering', managerId: '' },
        { id: 'dept-hr', name: 'Human Resources', managerId: '' }
      ];
      this.departments.set(defaults);
      this.saveToStorage(defaults);
    }
  }

  addDepartment(dept: Department): void {
    this.departments.update(current => {
      const updated = [...current, dept];
      this.saveToStorage(updated);
      return updated;
    });
  }

  updateDepartment(updatedDept: Department): void {
    this.departments.update(current => {
      const updated = current.map(d => d.id === updatedDept.id ? updatedDept : d);
      this.saveToStorage(updated);
      return updated;
    });
  }

  private loadFromStorage(): Department[] {
    const data = localStorage.getItem('erp_departments');
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(data: Department[]): void {
    localStorage.setItem('erp_departments', JSON.stringify(data));
  }
}