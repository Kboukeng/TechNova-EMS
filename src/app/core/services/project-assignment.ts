import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProjectAssignment as ProjectAssignmentModel } from '../models/project-assignment.model';
import { environment } from '../../../environments/environment';

@Service()
export class ProjectAssignmentService {
  private http = inject(HttpClient);

  getProjectAssignments() {
    return this.http.get<ProjectAssignmentModel[]>(`${environment.apiUrl}/projectAssignments`);
  }
}
