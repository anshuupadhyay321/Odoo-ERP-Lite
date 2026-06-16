import { Injectable, signal, computed, inject } from '@angular/core';
import { Employee } from '../models/employee.model';
import { DepartmentService } from './department.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  // Read persistent user input data straight from the browser's storage
  private employees = signal<Employee[]>(this.loadFromStorage());

  private deptService = inject(DepartmentService);

  // Publicly exposed read-only signals for UI layers
  allEmployees = computed(() => this.employees());

  // Computed analytics derived directly from dynamic user additions
  totalCount = computed(() => this.employees().length);
  activeCount = computed(() => this.employees().filter(e => e.status === 'Active').length);

  // Maps flat employee objects to include their actual human-readable department metrics
  employeesWithDeptDetails = computed(() => {
    const list = this.employees();
    const depts = this.deptService.allDepartments();

    return list.map(emp => {
      const matchedDept = depts.find(d => d.id === emp.departmentId);
      return {
        ...emp,
        departmentName: matchedDept ? matchedDept.name : 'Unassigned'
      };
    });
  });

  addEmployee(employee: Employee): void {
    this.employees.update(current => {
      const updated = [...current, employee];
      this.saveToStorage(updated);
      return updated;
    });
  }

  updateEmployee(updatedEmp: Employee): void {
    this.employees.update(current => {
      const updated = current.map(e => e.id === updatedEmp.id ? updatedEmp : e);
      this.saveToStorage(updated);
      return updated;
    });
  }

  deleteEmployee(id: string): void {
    this.employees.update(current => {
      const updated = current.filter(e => e.id !== id);
      this.saveToStorage(updated);
      return updated;
    });
  }

  private loadFromStorage(): Employee[] {
    const data = localStorage.getItem('erp_employees');
    return data ? JSON.parse(data) : []; // Starts empty if the user hasn't typed anything yet!
  }

  private saveToStorage(data: Employee[]): void {
    localStorage.setItem('erp_employees', JSON.stringify(data));
  }
}