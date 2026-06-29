import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Apropos } from './pages/apropos/apropos';
import { Contact } from './pages/contact/contact';
import { Navbar } from './pages/navbar/navbar';
import { Services } from './pages/services/services';

export const routes: Routes = [
    { 
        path: '',
        component: Navbar,
        children:[
            { 
                path: '', component: Accueil
            },
            { 
                path: 'apropo', component: Apropos 
            },
            { 
                path: 'contact', component: Contact 
            },
            {
                path: 'services', component: Services
            },

        ]
}
];