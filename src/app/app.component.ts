import { Component, OnInit } from '@angular/core';
import { EmpService } from './emp.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(public emp: EmpService) { }
  // data : any;

  ngOnInit(): void {
    this.getEmpData()
  }

  //  employees = [
  //   {id: 1345, Ename: 'varma', Job: 'SoftWare'},
  //   {id: 2345, Ename: 'purna', Job: 'SoftWare'},
  //   {id: 3345, Ename: 'chandra', Job: 'SoftWare'},
  //   {id: 4345, Ename: 'vikram', Job: 'SoftWare'},
  //   {id: 5345, Ename: 'teja', Job: 'SoftWare'},
  //  ]

  employees: any;
  showForm = false;
  formHeader = "Add Emp";
  des="";
  name = "";
  job = "";



  getEmpData() {
    this.emp.fetchData().subscribe((data) => {
      this.employees = data;
    })
  }

  delrow(id: any) {
    this.emp.deleteData(id).subscribe((res) => {
      this.getEmpData()
    })
  }
  cancel() {
    this.showForm = false;
  }

  saveForm() {

  }

  openForm(data:any=null) {
    this.showForm = true;
    if(data){
      this.des = data.des;
      this.name = data.name;
      this.job = data.job;
    }
  }
}
