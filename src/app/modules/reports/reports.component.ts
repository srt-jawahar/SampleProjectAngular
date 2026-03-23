import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ReportsService } from './reports.service';
import { saveAs } from 'file-saver';
import { MatPaginator } from '@angular/material/paginator';
// import { LoadDetailDisplay } from './modals/loadDetail';
import { LoadDetailDisplay } from './modals/loadDetail';

export interface LoadAgentDetails {
  loadId : number,
  agent : any,
  vehicleNumber : any,
  date : any,
  variety : any,
  grossWeight : number,
  tareWeight : number,
  pointRate : number,
  point : number,
  netweighperTon : number,
  netWeight : number,
  tonRate : number,
  bags : number,
  commission : number,
  unloading : number,
  totalAmount : number
}

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
  providers: [MessageService]
})



export class ReportsComponent implements OnInit {
 

  constructor(private fb : FormBuilder,
    private reportService : ReportsService,
    private activatedRoute : ActivatedRoute) {
      // this.onSubmit();
     }

  reportEntryForm : FormGroup;
  agents : any;

  reportDialog : boolean = false;

  reportDialog1 : boolean = false;
  
  agentResponse : any;

  selectedloadId : any; 

  loadDetails : any;

  loadTable : LoadDetailDisplay[];
  
  ngOnInit(): void {

    this.reportEntryForm = this.fb.group(
      {
        agent : ['', [Validators.required]],
      });

        // GET LOAD DETAILS BY AGENT.

      this.reportService.getAgentsFromLoad().subscribe((res) => this.agents = res);

        // GET LOADS BY ID
      
      // this.selectedloadId = this.activatedRoute.snapshot.params['id'];

      // this.reportService.getLoadDetailsById(this.selectedloadId)
      //     .subscribe((res) => {
      //       console.log('values', res);
      //       this.loadDetails = res;
      //       console.log('load', this.loadDetails);
      //     })

  }

  // agents = [
  //   {name : 'Marimuthu', abbr : 'MM'},
  //   {name : 'Tharmar', abbr : 'TH'},
  //   {name : 'Ravi', abbr : 'RA'},
  //   {name : 'Dharmaraj', abbr : 'DR'},
  //   {name : 'MGR', abbr : 'MGR'},
  //   {name : 'Others', abbr : 'OT'},
  // ];


  @ViewChild(MatPaginator) paginator: MatPaginator;

  onSubmit(): void {

    this.reportService.getResponsebyAgent(this.reportEntryForm.value.agent).subscribe(
      (data) => {
        if(this.reportEntryForm.valid)
        {
          this.agentResponse = data;
        console.log('AR', this.agentResponse);
        // this.displayedColumns = ['agent', 'date', 'totalAmount']
        // this.dataSource = this.agentResponse;
        this.reportDialog = true;
        }
      }
    )

  }

  // GET LOADID

  loadId : any;

  viewLoadDetails(event : any)
  {
    console.log('Event',event);
    this.loadId = event;
    this.reportService.getLoadDetailsById(event).subscribe(
        (res) => {
          this.loadDetails = res;
          this.reportDialog1 = true;

          this.loadDetails = [
            { title : 'loadId', content : this.loadDetails.loadId },
            { title : 'Agent', content : this.loadDetails.agent },
            { title : 'Date', content : this.loadDetails.date },
            { title : 'Vehicle', content : this.loadDetails.vehicleNumber },
            { title : 'Variety', content : this.loadDetails.variety },
            { title : 'Gross Weight', content : this.loadDetails.grossWeight },
            { title : 'Tare Weight', content : this.loadDetails.tareWeight },
            { title : 'Point Rate', content : this.loadDetails.pointRate },
            { title : 'Point', content : this.loadDetails.point },
            { title : 'NetWeightperTon', content : this.loadDetails.netweighperTon },
            { title : 'NetWeight', content : this.loadDetails.netWeight },
            { title : 'Ton Rate', content : this.loadDetails.tonRate },
            { title : 'Bags', content : this.loadDetails.bags },
            { title : 'Commision', content : this.loadDetails.commission },
            { title : 'Unloading', content : this.loadDetails.unloading },
            { title : 'Total Amount', content : this.loadDetails.totalAmount },
          ]

          console.log('LOad', res)
        });
  }

  printPDF()
  {
    let payload = {
      agent : this.reportEntryForm.value.agent,
    }
    console.log('PDF', event);
    this.reportService.pdfLoadDetailsByAgent(payload.agent).subscribe(
      {
        next : (res :any) => {
          console.log('Next', res);
          this.handleLoading(res);
        },
        error : (err) => {
          console.log('Error', err);
          this.handleError(err);
        }
      })
  }

    // PRINT PDF BY LOADS

  printPDFByLoad(event : any)
  {
    console.log('LoadId', this.loadId);
    let payload = {
      loadId : this.loadId,
    }
    console.log('PDF', event);
    this.reportService.pdfLoadDetailsByLoad(payload.loadId).subscribe(
      {
        next : (res :any) => {
          console.log('Next', res);
          this.handleLoading(res);
        },
        error : (err) => {
          console.log('Error', err);
          this.handleError(err);
        }
      })
  }

  handleLoading(res : any)
  {
    try {
      const blob = new Blob([res.body],
        {
          type : res.headers.get('content-type'),
        });

      const file = new File([blob], this.getFileName(res),
      {
        type : res.headers.get('content-Type'),
      }
      );

      saveAs(file);
    }

    catch(err) {
      var textFileAsBlob = new Blob([res.body], {
        type: res.headers.get('Content-Type'),
      });

      const file = new File([textFileAsBlob], this.getFileName(res));

      saveAs(file);
    }

    console.log('Result', res);

  }


  getFileName(response: any) {
    let name: string;
    console.log('FileName', response.headers.get('content-disposition'));

    try {
      const contentDisposition: string = response.headers.get('content-disposition');

      const [, filename] = contentDisposition.split('filename = ');

      // name = contentDisposition.split('filename');
      name = filename;

      console.log('Files', filename);
    }
    catch (e) {
      name = 'FileName_By_User' + new Date();
    }

    return name;

  }

  handleError(err: any) {
    // this.spinner = false;
    if (err.status.toString() === '504') {
      console.log('fgdhfjklg;hj');
    }
    else if (err.status.toString() === '400') {
      console.log(err);
     
    } else if (err.status.toString() === '404') {
      
    }
    else {
      
    }

  }


}


