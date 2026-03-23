import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { EstimatesService } from '../services/estimates.service';

@Component({
  selector: 'app-load-details',
  templateUrl: './load-details.component.html',
  styleUrls: ['./load-details.component.scss'],
  providers : [MessageService, EstimatesService]
})
export class LoadDetailsComponent {
  // addressForm = this.fb.group({
  //   company: null,
  //   firstName: [null, Validators.required],
  //   lastName: [null, Validators.required],
  //   address: [null, Validators.required],
  //   address2: null,
  //   city: [null, Validators.required],
  //   state: [null, Validators.required],
  //   postalCode: [null, Validators.compose([
  //     Validators.required, Validators.minLength(5), Validators.maxLength(5)])
  //   ],
  //   shipping: ['free', Validators.required]
  // });

  loadDetailForm = this.fb.group(
    {
      loadId : '',
      date : null,
      vehicleNumber : null,
      agent : [null,Validators.required],
      variety : [null,Validators.required],
      grossWeight : [null,Validators.required],
      tareWeight : [null,Validators.required],
      pointRate : [null,Validators.required],
      point : [null,Validators.required],
      netWeight : null,
      netWeightperTon : null,
      tonRate : null,
      bags : null,
      commision : null,
      unloading : null,
      totalAmount : null
    })

    hideVarietyInput : boolean = false;

    hideAgentInput : boolean = false;

  hasUnitNumber = false;


  agents = [
    {name : 'Marimuthu', abbr : 'MM'},
    {name : 'Tharmar', abbr : 'TH'},
    {name : 'Ravi', abbr : 'RA'},
    {name : 'Dharmaraj', abbr : 'DR'},
    {name : 'MGR', abbr : 'MGR'},
    {name : 'Others', abbr : 'OT'},
  ];

  variety = [
    { name : 'Thailand Black', code : 'TB'},
    { name : 'Thailand White', code : 'TW'},
    { name : 'Mullvadi', code : 'MV'},
    { name : 'Kuguma Rose', code : 'KR'},
    { name : 'Rose 226', code : 'R2'},
    { name : 'White Rose', code : 'WR'},
    { name : 'Others', code : 'OT'}
  ];

  constructor(private fb: FormBuilder,
    private estimateService : EstimatesService,
    private messageService : MessageService,
    private router : Router) {}

  onSubmit(): void {
    alert('Thanks!');
  }

  errorMessage : any;

  saveLoads()
  {
    this.estimateService.createLoads(this.loadDetailForm.value).subscribe(
      {
        next : (value) => {
          if(value != '')
          {
            console.log("Load Detail Successfully Updated" + this.loadDetailForm.value.loadId);
            this.messageService.add({severity:'success', summary: 'Suceess', detail: 'Loads Created Successfully'});
            // this.router.navigate(['dashboard/loadDetails/']);
          } 
          else {
            console.log("Shan't be empty")
            this.messageService.add({severity:'warn', summary: 'Invalid', detail: 'Fill All Mandatory Fields'});
          }
        },
        error:(err) =>
        {
          // console.log("groups create fails");
          this.errorMessage = err.error.message;
          this.messageService.add({severity:'error', summary: 'Failure', detail: 'Failed to Create Groups'});
          console.log("Error Message is",this.errorMessage);
      }
    }
    )
  }

  selection(event : any) {
    console.log('Selected', event.value);

    if(event.value === 'Others')
    {
      this.hideVarietyInput = true;
    }

  }

  agentSelection(event : any) {
    console.log('Selected', event.value);

    if(event.value === 'Others')
    {
      this.hideAgentInput = true;
    }

  }

}
