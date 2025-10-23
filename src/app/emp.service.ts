import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})



export class EmpService {

  url = "http://localhost:4000/emp"

  constructor(public http: HttpClient) { }
  
  fetchData(){
    return this.http.get(this.url)
  }

  deleteData(id: any){
   return this.http.delete(this.url+"/"+id)
  }
  
}
