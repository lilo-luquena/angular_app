import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ){}

  submit(){
    this.authService.login(this.email, this.password).subscribe({
      next: (res)=>{
        console.log(res);
        this.authService.setToken(res.access_token);
        this.authService.setCurrentUser(res.user);
        this.router.navigate(['/materials']);
      },
      error: (err)=>{
        console.log(err);
        this.errorMessage = err.error.error;
      }
    });
  }
}
