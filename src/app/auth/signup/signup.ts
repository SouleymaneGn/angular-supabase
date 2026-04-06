import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../services/supabase';
import { SignupPayload } from '../../user.type';
import {routes} from '../../app.routes';
import {Router} from '@angular/router';
import {Button} from 'primeng/button';
import {Card} from 'primeng/card';
import {InputText} from 'primeng/inputtext';
import {Password} from 'primeng/password';
import {Toast} from 'primeng/toast';
import { MessageService } from 'primeng/api';
import {email} from '@angular/forms/signals';


@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, Button, Card, InputText, Password, Toast],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
  providers: [MessageService]

})
export class Signup {

  private readonly supabaseService = inject(SupabaseService);
  private readonly router = inject(Router);
  private readonly messageService = inject(MessageService);

  form = new FormGroup({
  name: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  email: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  password: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  })

  async signUpEmail () {
  const user = this.form.getRawValue()
  const { error } = await this.supabaseService.signUpWithEmail(user);
    if (error) {
      this.showError(error.message)
      return
      //void this.router.navigate(['/signup']);
    }
     void this.router.navigate(['/auth/verify-email'],
      { queryParams: { email: user.email } }
      )

  }

  showError(message: string) {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: message });
  }

  verify_email(){
    localStorage.setItem('email', this.form.controls['email'].value);  }
}
