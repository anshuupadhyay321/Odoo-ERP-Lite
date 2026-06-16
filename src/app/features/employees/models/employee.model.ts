export interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    departmentId: string; // Relational link instead of hardcoded strings
    email: string;
    joiningDate: string;
    status: 'Active' | 'On Leave' | 'Terminated';
}