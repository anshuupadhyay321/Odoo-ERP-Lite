import { Injectable, signal, computed } from '@angular/core';
import { TimeoffRequest } from '../models/timeoff.model';

@Injectable({
  providedIn: 'root'
})
export class TimeoffService {
  private requests = signal<TimeoffRequest[]>(this.loadFromStorage());

  allRequests = computed(() => this.requests());
  pendingCount = computed(() => this.requests().filter(r => r.status === 'Pending').length);

  addRequest(request: TimeoffRequest): void {
    this.requests.update(current => {
      const updated = [...current, request];
      this.saveToStorage(updated);
      return updated;
    });
  }

  updateStatus(id: string, newStatus: 'Approved' | 'Rejected'): void {
    this.requests.update(current => {
      const updated = current.map(r => r.id === id ? { ...r, status: newStatus } : r);
      this.saveToStorage(updated);
      return updated;
    });
  }

  private loadFromStorage(): TimeoffRequest[] {
    const data = localStorage.getItem('erp_timeoff');
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(data: TimeoffRequest[]): void {
    localStorage.setItem('erp_timeoff', JSON.stringify(data));
  }
}