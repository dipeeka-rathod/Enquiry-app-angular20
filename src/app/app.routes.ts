import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { SubmitEnquiry } from './submit-enquiry/submit-enquiry';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'submit',
        component: SubmitEnquiry
    },
];
