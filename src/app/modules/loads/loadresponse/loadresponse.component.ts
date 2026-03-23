import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EstimatesService } from '../../services/estimates.service';
import { Car } from '../modal/loadResponse';

@Component({
  selector: 'app-loadresponse',
  templateUrl: './loadresponse.component.html',
  styleUrls: ['./loadresponse.component.scss']
})
export class LoadresponseComponent implements OnInit {

  constructor(
    private estimateService : EstimatesService,
    private router : ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.cols = [
      { field: 'loadId', header: 'loadId' },
      { field: 'date', header: 'Date' },
      { field: 'vehicleNumber', header: 'vehicleNumber' },
      { field: 'agent', header: 'agent' },
      { field: 'variety', header: 'variety' },
      { field: 'grossWeight', header: 'grossWeight' },
      { field: 'tareWeight', header: 'tareWeight' },
      { field: 'pointRate', header: 'pointRate' },
      { field: 'point', header: 'point' },
      { field: 'netWeight', header: 'netWeight' },
      { field: 'netweighperTon', header: 'netweighperTon' },
      { field: 'tonRate', header: 'tonRate' },
      { field: 'bags', header: 'bags' },
      { field: 'commission', header: 'commission' },
      { field: 'unloading', header: 'unloading' },
      { field: 'totalAmount', header: 'totalAmount' }
    ];

    this.estimateService.getAllLoads().subscribe((result) => {this.getLoadDetails = result; console.log('sh',this.getLoadDetails)});
    
  }

  cars: Car[];

  cols: any[];

  loads : any;

  getLoadDetails : any;

}
