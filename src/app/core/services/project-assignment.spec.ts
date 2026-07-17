import { TestBed } from '@angular/core/testing';

import { ProjectAssignment } from './project-assignment';

describe('ProjectAssignment', () => {
  let service: ProjectAssignment;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectAssignment);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
