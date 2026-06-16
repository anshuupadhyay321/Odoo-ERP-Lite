export interface TimeoffRequest {
    id: string;
    employeeId: string;
    employeeName: string;
    leaveType: 'Casual Leave' | 'Sick Leave' | 'Earned Leave';
    startDate: string;
    endDate: string;
    daysCount: number;
    reason: string;
    status: 'Approved' | 'Pending' | 'Rejected';
}