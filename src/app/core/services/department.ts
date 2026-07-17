import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Department as DepartmentModel } from '../models/department.model';
import { environment } from '../../../environments/environment';

@Service()
export class DepartmentService {
    private http = inject(HttpClient);

    getDepartments() {
        return this.http.get<DepartmentModel[]>(`${environment.apiUrl}/departments`)
    }
}
