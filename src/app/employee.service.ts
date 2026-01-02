import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IEmployee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private _url: string = "assets/data/employees.json";

  constructor(private http: HttpClient) { }

  //getEmployees(){
    //return [
    //{ id: 1, name: 'John Doe', age: 30, position: 'Software Engineer' },
    //{ id: 2, name: 'Jane Smith', age: 28, position: 'Project Manager' },
    //{ id: 3, name: 'Emily Johnson', age: 25, position: 'UX Designer' },
    //{ id: 4, name: 'Michael Brown', age: 35, position: 'DevOps Engineer' }
  //];
  //}
  getEmployees(): Observable<IEmployee[]>{
  return this.http.get<IEmployee[]>(this._url)  //// here we have cast our observable into an employee array by passing IEmployee type to the Get method
  }

  //So, This is the second step , we have cast the observable into our Employee array

  //There are four steps to use a service
  //1.HTTP Get request from EmpService
  //2.Recieve the observable and cast it into an employee array//Observable is nothing but HTTP response that arise asynchronously 
  //3.subscribe to the observable from EmpList and EmpDetails
  //Assign the employee array to a local variable.

  //RxJS : External Javascript lib to work with observables
}
