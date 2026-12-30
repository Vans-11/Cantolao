import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './public/public-layout/public-layout.component';
import { HomeComponent } from './public/home/home.component';
import { NosotrosComponent } from './public/nosotros/nosotros.component';
import { CategoriasComponent } from './public/categorias/categorias.component';
import { HorariosComponent } from './public/horarios/horarios.component';
import { ClaseGratuitaComponent } from './public/clase-gratuita/clase-gratuita.component';
import { ContactoComponent } from './public/contacto/contacto.component';
import { LoginComponent } from './admin/login/login.component';
import { AdminLayoutComponent } from './admin/admin-layout/admin-layout.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AdminAlumnosComponent } from './admin/alumnos/alumnos.component';
import { AdminCategoriasComponent } from './admin/categorias/categorias.component';
import { AdminHorariosComponent } from './admin/horarios/horarios.component';
import { AdminInscripcionesComponent } from './admin/inscripciones/inscripciones.component';
import { AdminPagosComponent } from './admin/pagos/pagos.component';
import { AdminSolicitudesComponent } from './admin/solicitudes/solicitudes.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'nosotros', component: NosotrosComponent },
      { path: 'categorias', component: CategoriasComponent },
      { path: 'horarios', component: HorariosComponent },
      { path: 'clase-gratuita', component: ClaseGratuitaComponent },
      { path: 'contacto', component: ContactoComponent }
    ]
  },
  { path: 'admin/login', component: LoginComponent },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'alumnos', component: AdminAlumnosComponent },
      { path: 'categorias', component: AdminCategoriasComponent },
      { path: 'horarios', component: AdminHorariosComponent },
      { path: 'inscripciones', component: AdminInscripcionesComponent },
      { path: 'pagos', component: AdminPagosComponent },
      { path: 'solicitudes', component: AdminSolicitudesComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
