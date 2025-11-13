import { Component, computed, effect, model, signal, Signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { single } from 'rxjs';

@Component({
  selector: 'app-login-component',
  imports: [CardModule, FormsModule, PasswordModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
    mUserName = signal<string>('');
    mPassWord = signal<string>('');
    mDisabled = computed(() => this.mUserName() == '' || this.mPassWord() == '');

    constructor() {
      effect(() => {
        console.log(this.mPassWord(), this.mUserName())
      })
    }

    onSubmit() {
      console.log('logged in')
    }
}
