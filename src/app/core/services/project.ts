import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project as ProjectModel } from '../models/project.model';
import { environment } from '../../../environments/environment';

@Service()
export class ProjectService {
    private http = inject(HttpClient);

    getProjects() {
        return this.http.get<ProjectModel[]>(`${environment.apiUrl}/projects`)
    }
}
