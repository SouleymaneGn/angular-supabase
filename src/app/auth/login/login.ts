import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../../services/supabase';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginPayload } from '../../user.type';
import {InputText} from 'primeng/inputtext';
import {Password} from 'primeng/password';
import {Button} from 'primeng/button';
import {Card} from 'primeng/card';

export interface Singn{
  email:string
  password : string
}

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputText, Password, Button, Card],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
 email = signal('');
  password = signal('');

  private readonly supabaseService = inject(SupabaseService);
  private readonly router = inject(Router);

  form = new FormGroup({
  email: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  password: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  })

  async signInWithEmail() {
     const user:LoginPayload = this.form.getRawValue()
    if (this.form.invalid)  return
    console.log(user)
    const { error } = await this.supabaseService.signInWithEmail(user);
    if (error) {
      alert('Error signing in: ' + error.message);
    } else {
      this.router.navigate(['/profile'])
    }
  }

  navigateToSignup() {
    this.router.navigate(['/signup']);
  }
}
