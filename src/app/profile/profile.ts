import { Component, inject, signal } from '@angular/core';
import { SupabaseService } from '../services/supabase';
import { Router } from '@angular/router';
import { User } from '../user.type';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
private readonly supabaseService = inject(SupabaseService);
  private readonly router = inject(Router);
user = signal<User | null>(null);
  ngOnInit() {
    this.fetchUser();
  }

  async fetchUser() {
    const { data } = await this.supabaseService.getUser();
    this.user.set(data.user)
    if (!this.user) {
      this.router.navigate(['/login']);
    }
  }
  async signOut() {
    await this.supabaseService.signOut();
    this.router.navigate(['/login']);
  }
}
