import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'employee-list',
  template: `
      <h2>Employee List employeeList</h2>
      <ul *ngFor="let employee of employees">
        <li>{{ employee.name }}</li>
      </ul>
  `,
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  
  //public employees = [
    //{ id: 1, name: 'John Doe', age: 30, position: 'Software Engineer' },
    //{ id: 2, name: 'Jane Smith', age: 28, position: 'Project Manager' },
    //{ id: 3, name: 'Emily Johnson', age: 25, position: 'UX Designer' },
    //{ id: 4, name: 'Michael Brown', age: 35, position: 'DevOps Engineer' }

  //];

  public employees = [];

  constructor(private _employeeService : EmployeeService) { }

  ngOnInit() {
    this.employees = this._employeeService.getEmployees();
  }

}
