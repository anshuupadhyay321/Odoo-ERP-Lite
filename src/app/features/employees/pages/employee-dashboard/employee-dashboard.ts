import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ErpCard } from '../../../../shared/components/erp-card/erp-card';
import { EmployeeService } from '../../services/employee.service';
import { DepartmentService } from '../../services/department.service';
import { Employee } from '../../models/employee.model';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule, ErpCard, ReactiveFormsModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css',
})
export class EmployeeDashboard {
  private fb = inject(FormBuilder);
  employeeService = inject(EmployeeService);
  deptService = inject(DepartmentService);

  // Structural Navigation Streams
  activeTab = signal<'employees' | 'departments'>('employees');
  activeSubTab = signal<'view' | 'create'>('view');

  // Form Edit & Creation Flags
  isEditingEmployee = signal<boolean>(false);
  editingEmployeeId = signal<string | null>(null);

  isEditingDepartment = signal<boolean>(false);
  editingDepartmentId = signal<string | null>(null);
  showInlineDeptField = signal<boolean>(false);

  employeeForm!: FormGroup;
  departmentForm!: FormGroup;

  // Signals-derived state pipelines
  employees = this.employeeService.employeesWithDeptDetails;
  departments = this.deptService.allDepartments;
  totalCount = this.employeeService.totalCount;
  activeCount = this.employeeService.activeCount;

  // Dynamic cross-reference pipeline to resolve department heads mapping metrics
  departmentsWithHeadNames = computed(() => {
    const depts = this.departments();
    const staff = this.employeeService.allEmployees();

    return depts.map(d => {
      const headWorker = staff.find(e => e.id === d.managerId);
      return {
        ...d,
        managerNameName: headWorker ? headWorker.name : 'No Head Assigned'
      };
    });
  });

  // Automatically track and fetch the Head of Department based on form selections
  autoSelectedDeptHead = computed(() => {
    const selectedValue = this.employeeForm?.get('departmentId')?.value;
    if (!selectedValue) return 'No Department Selected';

    // Safe search: Check against both ID and Name to ensure a solid match
    const matchedDept = this.departmentsWithHeadNames().find(d =>
      d.id === selectedValue || d.name === selectedValue
    );

    return matchedDept ? matchedDept.managerNameName : 'No Head Assigned';
  });

  constructor() {
    this.initForms();
  }

  initForms() {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
      departmentId: ['', [Validators.required]],
      joiningDate: ['', [Validators.required]],
      status: ['Active', [Validators.required]],
      newDeptNameName: [''] // Quick target field placeholder if creating inline
    });

    this.departmentForm = this.fb.group({
      name: ['', [Validators.required]],
      managerId: ['']
    });
  }

  switchTab(tab: 'employees' | 'departments') {
    this.activeTab.set(tab);
    this.activeSubTab.set('view');
    this.resetActionStates();
  }

  switchSubTab(subTab: 'view' | 'create') {
    this.activeSubTab.set(subTab);
    if (subTab === 'create' && !this.isEditingEmployee()) {
      this.employeeForm.reset({ status: 'Active', departmentId: '' });
    }
  }

  resetActionStates() {
    this.isEditingEmployee.set(false);
    this.editingEmployeeId.set(null);
    this.isEditingDepartment.set(false);
    this.editingDepartmentId.set(null);
    this.showInlineDeptField.set(false);
    this.departmentForm.reset();
  }

  // Quick Action Handler to switch directly to full edit mode mapping employee metrics
  startEditEmployee(emp: any) {
    this.isEditingEmployee.set(true);
    this.editingEmployeeId.set(emp.id);
    this.employeeForm.patchValue({
      name: emp.name,
      email: emp.email,
      role: emp.role,
      departmentId: emp.departmentId,
      joiningDate: emp.joiningDate,
      status: emp.status
    });
    this.switchSubTab('create');
  }

  startEditDepartment(dept: Department) {
    this.isEditingDepartment.set(true);
    this.editingDepartmentId.set(dept.id);
    this.departmentForm.patchValue({
      name: dept.name,
      managerId: dept.managerId
    });
  }

  toggleInlineDept() {
    this.showInlineDeptField.update(v => !v);
  }

  // Dynamic cross-module feature generation step shortcut
  createDepartmentInline() {
    const inlineName = this.employeeForm.get('newDeptNameName')?.value;
    if (!inlineName || inlineName.trim() === '') return;

    const newDept: Department = {
      id: 'dept-' + crypto.randomUUID().substring(0, 8),
      name: inlineName,
      managerId: ''
    };

    this.deptService.addDepartment(newDept);
    this.employeeForm.get('departmentId')?.setValue(newDept.id);
    this.employeeForm.get('newDeptNameName')?.setValue('');
    this.showInlineDeptField.set(false);
  }

  onEmployeeSubmit() {
    if (this.employeeForm.invalid) return;

    const formValues = { ...this.employeeForm.value };
    delete formValues.newDeptNameName; // Pull out configuration garbage fields

    if (this.isEditingEmployee()) {
      const updatedEmp: Employee = {
        id: this.editingEmployeeId()!,
        ...formValues
      };
      this.employeeService.updateEmployee(updatedEmp);
    } else {
      const newEmp: Employee = {
        id: 'emp-' + crypto.randomUUID().substring(0, 8),
        ...formValues
      };
      this.employeeService.addEmployee(newEmp);
    }

    this.resetActionStates();
    this.switchSubTab('view');
  }

  onDepartmentSubmit() {
    if (this.departmentForm.invalid) return;

    if (this.isEditingDepartment()) {
      const updated: Department = {
        id: this.editingDepartmentId()!,
        ...this.departmentForm.value
      };
      this.deptService.updateDepartment(updated);
    } else {
      const newDept: Department = {
        id: 'dept-' + crypto.randomUUID().substring(0, 8),
        ...this.departmentForm.value
      };
      this.deptService.addDepartment(newDept);
    }

    this.resetActionStates();
  }

  removeEmployee(id: string) {
    if (confirm('Are you sure you want to remove this employee record?')) {
      this.employeeService.deleteEmployee(id);
    }
  }
}
