import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ReportsService } from '../reports/reports.service';
import { EstimatesService } from '../services/estimates.service';
import { LoadpurchaseHistory } from './modals/paymenthistory';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss'],
  providers : [MessageService]
})
export class PaymentsComponent implements OnInit {

  paymentForm : FormGroup;

  listofAgents : any;

  agentPayment : any;

  errors : any;

  purchaseHistoryArray : LoadpurchaseHistory[];

  paymenthistory : any;

  purchasehistory : any;

  purchaseHistoryDialog : boolean = false;

  paymentHistoryDialog : boolean = false;

  constructor(
    private fb : FormBuilder,
    private estimateService : EstimatesService,
    private reportService : ReportsService,
    private messageService : MessageService
  ) { }

  ngOnInit(): void {

    this.paymentForm = this.fb.group(
      {
        agent : ['', Validators.required],
      })

    this.estimateService.getAgents().subscribe(data => {
      this.listofAgents = data; 
      console.log('he', data)}
      );

  }

  agents = [
    {name : 'Marimuthu', abbr : 'MM'},
    {name : 'Tharmar', abbr : 'TH'},
    {name : 'Ravi', abbr : 'RA'},
    {name : 'Dharmaraj', abbr : 'DR'},
    {name : 'MGR', abbr : 'MGR'},
    {name : 'Others', abbr : 'OT'},
  ];


    // PAYMENT 

  payments()
  {
    let payload = {
      agent : this.paymentForm.value.agent,
    }

    this.reportService.balance(payload.agent).subscribe(data => {
      console.log('Dtaa', data);
      this.agentPayment = data;
      console.log('Agent', data);
    });

  }

  paymentHistory()
  {
    let payload = {
      agent : this.paymentForm.value.agent,
    }

    this.estimateService.getPurcahseHistoryByAgent(payload.agent).subscribe((res) => 
      {
        this.paymenthistory = res;
        this.paymentHistoryDialog = true;
        console.log('pYMHISTORY', this.paymenthistory);
      })

  }

  purchaseHistory()
  {
    let payload = {
      agent : this.paymentForm.value.agent,
    }

    this.estimateService.getResponsebyAgent(payload.agent).subscribe((res) => 
      {
        this.purchasehistory = res;
        console.log('pYMHISTORY', this.purchasehistory);
        this.purchaseHistoryDialog = true;

        // this.purchaseHistoryArray = [
        //   { title : 'Agent', content : this.purchasehistory.agent},
        //   { title : 'Date', content : this.purchasehistory.date},
        //   { title : 'Variety', content : this.purchasehistory.variety},
        //   { title : 'NetWeight', content : this.purchasehistory.netWeight},
        //   { title : 'Total Amount', content : this.purchasehistory.totalAmount}

        // ]

      })

  }

}
