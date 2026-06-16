export interface Department {
    id: string;
    name: string;
    managerId: string;   // Maps to an Employee ID
    managerName?: string; // Cache field for fast lookups
}