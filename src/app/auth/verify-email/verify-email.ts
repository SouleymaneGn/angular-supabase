import {Component, OnInit, signal} from '@angular/core';
import {Card} from 'primeng/card';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-verify-email',
  imports: [
    Card
  ],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.scss',
})
export class VerifyEmail implements OnInit {
  email = signal('');

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.email.set(params['email'] || '');
    });
  }



}
