import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor() { }

  getEmployees(){
    return [
    { id: 1, name: 'John Doe', age: 30, position: 'Software Engineer' },
    { id: 2, name: 'Jane Smith', age: 28, position: 'Project Manager' },
    { id: 3, name: 'Emily Johnson', age: 25, position: 'UX Designer' },
    { id: 4, name: 'Michael Brown', age: 35, position: 'DevOps Engineer' }
  ];

  }
}
