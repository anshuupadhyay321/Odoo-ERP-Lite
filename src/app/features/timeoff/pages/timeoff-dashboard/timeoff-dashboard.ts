import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ErpCard } from '../../../../shared/components/erp-card/erp-card';
import { TimeoffService } from '../../services/timeoff.service';
import { EmployeeService } from '../../../employees/services/employee.service';
import { TimeoffRequest } from '../../models/timeoff.model';

@Component({
  selector: 'app-timeoff-dashboard',
  imports: [CommonModule, ReactiveFormsModule, ErpCard],
  templateUrl: './timeoff-dashboard.html',
  styleUrl: './timeoff-dashboard.css',
})
export class TimeoffDashboard {
  private fb = inject(FormBuilder);
  timeoffService = inject(TimeoffService);
  employeeService = inject(EmployeeService);

  activeTab = signal<'dashboard' | 'apply'>('dashboard');
  timeoffForm!: FormGroup;

  requests = this.timeoffService.allRequests;
  pendingCount = this.timeoffService.pendingCount;
  employees = this.employeeService.allEmployees;

  constructor() {
    this.initForm();
  }

  initForm() {
    this.timeoffForm = this.fb.group({
      employeeId: ['', [Validators.required]],
      leaveType: ['Casual Leave', [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      reason: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  switchTab(tab: 'dashboard' | 'apply') {
    this.activeTab.set(tab);
    if (tab === 'apply') this.timeoffForm.reset({ leaveType: 'Casual Leave' });
  }

  onSubmit() {
    if (this.timeoffForm.invalid) return;

    const selectedEmp = this.employees().find(e => e.id === this.timeoffForm.value.employeeId);
    if (!selectedEmp) return;

    // Calculate duration in days automatically from dates
    const start = new Date(this.timeoffForm.value.startDate);
    const end = new Date(this.timeoffForm.value.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const newRequest: TimeoffRequest = {
      id: 'leave-' + crypto.randomUUID().substring(0, 8),
      employeeId: selectedEmp.id,
      employeeName: selectedEmp.name,
      leaveType: this.timeoffForm.value.leaveType,
      startDate: this.timeoffForm.value.startDate,
      endDate: this.timeoffForm.value.endDate,
      daysCount: diffDays,
      reason: this.timeoffForm.value.reason,
      status: 'Pending'
    };

    this.timeoffService.addRequest(newRequest);
    this.switchTab('dashboard');
  }

  approveRequest(id: string) {
    this.timeoffService.updateStatus(id, 'Approved');
  }

  rejectRequest(id: string) {
    this.timeoffService.updateStatus(id, 'Rejected');
  }
}
