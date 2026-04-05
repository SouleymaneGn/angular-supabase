import { Routes } from '@angular/router';
import { Profile } from './profile/profile';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
        path:"auth",
        loadChildren:()=>import("./auth/auth.routes").then((m)=>m.authRoutes)
    },
    {
        path:"profile",
        component:Profile,
        canActivate: [authGuard],

    }
];
