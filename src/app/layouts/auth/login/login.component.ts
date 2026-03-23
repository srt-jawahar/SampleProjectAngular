import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers : [MessageService]
})
export class LoginComponent {
  loginForm = this.fb.group({
    usernameOrEmail: [null, Validators.required],
    password: [null, Validators.required],
    isSuperUser : ['', Validators.required]
  });

  hasUnitNumber = false;
  currentUser : any;
  errorMessage : any;
  // isLoading = new BehaviorSubject<false>();

  constructor(private fb: FormBuilder,
    private messageService : MessageService,
    private router : Router,
    private authService : AuthService) {}

  login(payload : any)
  {

    let paylo = {
      usernameOrEmail : this.loginForm.value.usernameOrEmail,
      password : this.loginForm.value.password,
      isSuperUser : 'N'
    }

    this.authService.login(paylo).subscribe(
      {
        next : (value) => {
          if(this.loginForm.valid)
          {
            this.messageService.add({severity:'success', summary: 'Suceess', detail: 'Login Success'});
          } else {
            this.messageService.add({severity:'warn', summary: 'Invalid', detail: 'Invalid Credentials'});
          }
          this.router.navigate(['/dashboard/load']);
        },
        error : (err) => {
          this.errorMessage = err.error.message;
          this.messageService.add({severity:'error', summary: 'Failure', detail: 'Login Failed'});
          console.log(this.errorMessage);
        }
      }
    )
  }
}
