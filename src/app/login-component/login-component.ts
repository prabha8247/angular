import { Component, computed, effect, model, signal, Signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { single } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [CardModule, FormsModule, PasswordModule, ButtonModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
    mUserName = signal<string>('');
    mPassWord = signal<string>('');
    mDisabled = computed(() => this.mUserName() == '' || this.mPassWord() == '');

    constructor(private router: Router) {
      effect(() => {
        console.log(this.mPassWord(), this.mUserName())
      })
    }

    onSubmit() {
      console.log('logged in');
      this.router.navigate(['productList']);
    }
}
