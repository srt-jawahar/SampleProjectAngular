import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EstimatesService } from '../../services/estimates.service';

@Component({
  selector: 'app-tuberloads',
  templateUrl: './tuberloads.component.html',
  styleUrls: ['./tuberloads.component.scss']
})
export class TuberloadsComponent implements OnInit {

  constructor(
    private router : ActivatedRoute,
    private estimateService : EstimatesService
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

    const res = this.router.snapshot.params['loadId'];

    this.estimateService.getLoadsById(res).subscribe((result) =>{console.log('gsj',result);
                  this.getLoadDetails = result});

  }

  getLoadDetails : any;

  cols: any;

  loads : any;
}
