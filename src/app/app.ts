import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Signup } from "./auth/signup/signup";
import {VerifyEmail} from './auth/verify-email/verify-email';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Signup, VerifyEmail],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App   {
  constructor(){

  }
  protected readonly title = signal('angular-supabase');

}
