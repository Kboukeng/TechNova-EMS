export interface Project {
  id: string;
  name: string;
  description: string;
  managerId?: string;
  startDate: string;
  endDate: string;
  budget: number;
  priority: 'Low' | 'Medium' | 'High';
  progressPercentage: number;
  status: 'Planning' | 'In Progress' | 'Completed' | 'Cancelled';
}
