import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavigationbarComponent } from './navigationbar/navigationbar.component';
import { LayoutModule } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { LoadDetailsComponent } from './modules/load-details/load-details.component';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';
import { DefaultComponent } from './layouts/default/default.component';
import { LoginComponent } from './layouts/auth/login/login.component';
import {ToastModule} from 'primeng/toast';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ReportsComponent } from './modules/reports/reports.component';
import { PaymentsComponent } from './modules/payments/payments.component';
import { AgentDueComponent } from './modules/agent-due/agent-due.component';
import { DisplayComponent } from './display/display.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoadresponseComponent } from './modules/loads/loadresponse/loadresponse.component';
import {TableModule} from 'primeng/table';
import { TuberloadsComponent } from './modules/loads/tuberloads/tuberloads.component';
import { LoadDashboardComponent } from './modules/loads/load-dashboard/load-dashboard.component';
import {CardModule} from 'primeng/card';
import {ButtonModule} from 'primeng/button';
import {RippleModule} from 'primeng/ripple';
import {DropdownModule} from 'primeng/dropdown';
import {PasswordModule} from 'primeng/password';
import {InputTextModule} from 'primeng/inputtext';
import { AuthService } from './layouts/auth/login/services/auth.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { JWT_OPTIONS } from '@auth0/angular-jwt';
import { MainInterceptor } from './interceptor/main.interceptor';
import { PaymentDashboardComponent } from './modules/payments/components/payment-dashboard/payment-dashboard.component';
import { PaymentEntryComponent } from './modules/payments/components/payment-entry/payment-entry.component';
import {DialogModule} from 'primeng/dialog';
import {DividerModule} from 'primeng/divider';

@NgModule({
  declarations: [
    AppComponent,
    NavigationbarComponent,
    LoadDetailsComponent,
    DefaultComponent,
    LoginComponent,
    ReportsComponent,
    PaymentsComponent,
    AgentDueComponent,
    DisplayComponent,
    LoadresponseComponent,
    TuberloadsComponent,
    LoadDashboardComponent,
    PaymentDashboardComponent,
    PaymentEntryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    LayoutModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCardModule,
    ReactiveFormsModule,
    DividerModule,
    ToastModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    HttpClientModule,
    CardModule,
    ButtonModule,
    RippleModule,
    DropdownModule,
    InputTextModule,
    PasswordModule,
    DialogModule,
TableModule
  ],
  providers: [
    AuthService,
    JwtHelperService,

    { provide: JWT_OPTIONS, useValue: JWT_OPTIONS },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: MainInterceptor,
      multi: true,
    },

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
