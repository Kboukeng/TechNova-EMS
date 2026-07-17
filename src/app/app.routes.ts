import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { EmployeeList } from './features/employees/employee-list/employee-list';
import { DepartmentList } from './features/departments/department-list/department-list';
import { ProjectList } from './features/projects/project-list/project-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'employees', component: EmployeeList },
      { path: 'departments', component: DepartmentList },
      { path: 'projects', component: ProjectList },
    ],
  },
];
