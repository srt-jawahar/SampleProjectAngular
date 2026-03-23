import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { EstimatesService } from 'src/app/modules/services/estimates.service';

@Component({
  selector: 'app-payment-entry',
  templateUrl: './payment-entry.component.html',
  styleUrls: ['./payment-entry.component.scss'],
  providers : [MessageService]
})
export class PaymentEntryComponent implements OnInit {

  constructor(private fb : FormBuilder,
    private estimateService : EstimatesService,
    private messageService : MessageService) { }

    // FORMS

  paymentEntryForm : FormGroup;

  hideAgentInput : boolean = false;

  agents : any;

  ngOnInit(): void {

    this.paymentEntryForm = this.fb.group(
      {
        agent : [null, [Validators.required]],
        date : [null, [Validators.required]],
        amount : ['', [Validators.required]]
      })

    
      // Agents
      
      this.agents = [
        {name : 'Marimuthu', abbr : 'MM'},
        {name : 'Tharmar', abbr : 'TH'},
        {name : 'Ravi', abbr : 'RA'},
        {name : 'Dharmaraj', abbr : 'DR'},
        {name : 'MGR', abbr : 'MGR'},
        {name : 'Others', abbr : 'OT'},
      ];

  }

  agentSelection(event : any) {
    console.log('Selected', event.value);

    if(event.value === 'Others')
    {
      this.hideAgentInput = true;
    }

  }

  savePayeeDetails()
  {

    this.estimateService.createPayeeDetails(this.paymentEntryForm.value).subscribe(
      {
        next : (value) => {
          if(value != '')
          {
            this.messageService.add(
              {
                severity:'success', summary: 'Suceess', detail: 'Payee Details Added Successfully'
              });
          } else {
            this.messageService.add(
              {
                severity:'error', summary: 'Failure', detail: 'Failed to Payee Details'
              });
          }
        }
      })
  }

}
