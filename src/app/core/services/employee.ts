import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee as EmployeeModel } from '../models/employee.model';
import { environment } from '../../../environments/environment';

@Service()
export class EmployeeService {
    private http = inject(HttpClient);

    getEmployees() {
        return this.http.get<EmployeeModel[]>(`${environment.apiUrl}/employees`);
    }
}
