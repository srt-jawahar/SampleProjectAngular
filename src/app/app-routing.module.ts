import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DisplayComponent } from './display/display.component';
import { AuthGuard } from './layouts/auth/auth.guard';
import { LoginComponent } from './layouts/auth/login/login.component';
import { DefaultComponent } from './layouts/default/default.component';
import { AgentDueComponent } from './modules/agent-due/agent-due.component';
import { LoadDetailsComponent } from './modules/load-details/load-details.component';
import { LoadDashboardComponent } from './modules/loads/load-dashboard/load-dashboard.component';
import { LoadresponseComponent } from './modules/loads/loadresponse/loadresponse.component';
import { TuberloadsComponent } from './modules/loads/tuberloads/tuberloads.component';
import { PaymentDashboardComponent } from './modules/payments/components/payment-dashboard/payment-dashboard.component';
import { PaymentEntryComponent } from './modules/payments/components/payment-entry/payment-entry.component';
import { PaymentsComponent } from './modules/payments/payments.component';
import { ReportsComponent } from './modules/reports/reports.component';


const routes: Routes = [

  {
    path : '',
    component : LoginComponent,
    pathMatch : 'full'
  },

  {
    path : 'dashboard',
    component : DefaultComponent,
    canActivate : [AuthGuard],
    children : [
      {
        path : 'load',
        component : LoadDetailsComponent,
        pathMatch : 'full'
      },
      {
        path : 'loadDetails',
        component : LoadresponseComponent
      },
      {
        path : 'loads',
        component : LoadDashboardComponent
      },
      {
        path : 'paymentDetails',
        component : PaymentsComponent,
        pathMatch : 'full'
      },
      {
        path : 'paymentEntry',
        component : PaymentEntryComponent,
        pathMatch : 'full'
      },
      {
        path : 'payments',
        component : PaymentDashboardComponent,
        pathMatch : 'full'
      },
      {
        path : 'display',
        component : DisplayComponent
      },
      {
        path : 'reports',
        component : ReportsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
