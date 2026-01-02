import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'employee-details',
  template: `
      <h2>Employee List from employeeDetails component</h2>
      <ul *ngFor="let employee of employees">
        <li>{{employee.id}}. {{ employee.name }} . {{ employee.age }} . {{ employee.position }}</li>
      </ul>
  `,
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent implements OnInit {

 // public employees = [
 //   { id: 1, name: 'John Doe', age: 30, position: 'Software Engineer' },
 //   { id: 2, name: 'Jane Smith', age: 28, position: 'Project Manager' },
 //   { id: 3, name: 'Emily Johnson', age: 25, position: 'UX Designer' },
 //   { id: 4, name: 'Michael Brown', age: 35, position: 'DevOps Engineer' }

  //];

  //this employees data can be fetched from a service as well, as this is not a good practice to have data in component directly(as i copy/paste same data in employee-details component from employee-list component)
  //instead we can use Angular Services to fetch and share data between components
  //So , service is nothing but a class for specific purpose like data fetching, logging ,etc and can be injected into components using Dependency Injection(DI) mechanism of Angular
  //DI as a design pattern helps to create dependent objects outside of a class and provide those objects to a class through different ways.  
  //DI as a pattern makes our application more modular, reusable and maintainable.
  //DI as a framework feature helps to inject the services into components and other services.//recommonded way of DI
  //DI as a framwork 1.Define the EmployeeService class
  //2.Register with injector
  //3.Declare as dependency in EmpList and EmpDetail

  public employees = [];


  constructor(private _employeeService : EmployeeService) { }

  ngOnInit() {
    this._employeeService.getEmployees()
         .subscribe(data => this.employees = data); ////'data' in LHS is argument in function and 'this.employees = data' is the body of the function
 
  }

}
