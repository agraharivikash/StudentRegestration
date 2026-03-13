import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  toggleForm: boolean = true;

  registerObj: any = {
   userId : 0,
  emailId :"",
  Password :"",
  fullNme :"",
  mobileNo :"",
  createdDate :new Date(),
  };
  loginObj: any = {
    emailId: "",
    password: ""
  };

  


  http = inject(HttpClient);
  router = inject(Router);
  onRegister(){
    this.http.post("https://localhost:7186/api/CreateNewUser",this.registerObj).subscribe((res:any)=>{
      debugger;
      alert("Registration successful");
    },error=>{
      debugger;
      alert("Registration failed");
    });
  }
  
  onLogin(){
    this.http.post("https://localhost:7186/api/Login",this.loginObj).subscribe((res:any)=>{
      debugger;
      alert("Login successful");
      localStorage.setItem('userApp',JSON.stringify(res));
      this.router.navigate(['user-list']);
    },error=>{
      debugger;
      alert("Login failed");
    });}
}
