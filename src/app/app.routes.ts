import { Routes } from '@angular/router';
import LoginComponent from './components/login/login.component';
import EstudianteComponent from './components/estudiante/estudiante.component';
import CursosComponent from './components/cursos/cursos.component';

export const routes: Routes = [


   
    {
        path: '',
        component: LoginComponent,
        title: 'Login',
    },
    
    {
        path: '',
        component: LoginComponent,
        title: 'login',
    },
    {
        path: 'estudiantes',
        component: EstudianteComponent,
        title: 'Estudiantes',
    },

     {
        path: 'cursos',
        component: CursosComponent,
        title: 'cursos',
    },
    
    { 
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    }
        
        
    

];
