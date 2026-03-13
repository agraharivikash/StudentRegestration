import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  userList : any[] = [];
  constructor(private http: HttpClient) {
    
   }
  ngOnInit(): void {
    this.getUsers();
    throw new Error('Method not implemented.');
  }
  getUsers(){
    this.http.get("https://localhost:7186/api/GetAllUsers").subscribe((res:any)=>{
      
      console.log(res);
    },error=>{
      
      alert("Failed to fetch users");
    });
  }

}
