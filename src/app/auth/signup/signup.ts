import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../../services/supabase';
import { SignupPayload } from '../../user.type';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {

  private readonly supabaseService = inject(SupabaseService);

  form = new FormGroup({
  name: new FormControl('', {validators: [Validators.required],nonNullable:true}),  
  email: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  password: new FormControl('', {validators: [Validators.required],nonNullable:true}),
  })

  async signUpEmail () {
  const user = this.form.getRawValue()
  const { error } = await this.supabaseService.signUpWithEmail(user);
    if (error) {
      alert('Error signing up: ' + error.message);
    } 
  }
}
