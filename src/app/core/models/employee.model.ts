export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female' | 'other';
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
  address: string;
  departmentId: string;
  position: string;
  dateHired: string;
  salary: number;
  status: 'Active' | 'On Leave' | 'Suspended' | 'Resigned';
  profilePicture: string;
}