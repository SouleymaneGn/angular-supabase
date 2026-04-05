import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import {VerifyEmail} from './verify-email/verify-email';

export const authRoutes: Routes = [
    {
        path:'login',
        component:Login
    },
     {
        path:'signup',
        component:Signup
    },
    {
      path:"verify-email",
      component:VerifyEmail
    }
];
