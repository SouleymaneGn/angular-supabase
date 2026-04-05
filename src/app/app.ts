import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from '@supabase/supabase-js';
import { Login } from "./auth/login/login";
import { Signup } from "./auth/signup/signup";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Signup],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App   {
  constructor(){

  }
  protected readonly title = signal('angular-supabase');
  
}
