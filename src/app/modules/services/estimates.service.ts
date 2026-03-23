import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstimatesService {

  constructor(
    private http : HttpClient
  ) { }


  createLoads(payload : any) : Observable<any>
    {
        return this.http.post<any>(`/MSFEstimates/api/load/CreateorUpdateLoadDetails`, payload)
            .pipe(map((res) => console.log('Save Loads', res)));
    }

  baseurl = '/MSFEstimates/api/load';

  getLoadsById(id : number)
  {
    return this.http.get<any>(this.baseurl + '/get/' + id);
  }

  getAllLoads()
  {
    return this.http.get<any>(this.baseurl + '/getLoads');
  }


    // PAYMENTS SCREEN

  // get All Agents Name

  getAgents()
  {
    return this.http.get<any>(`/MSFEstimates/api/load/listofAgents`);
  }

  // Create Payee Details

  createPayeeDetails(payload : any) : Observable<any>
  {
    return this.http.post<any>(`/MSFEstimates/api/amount/createpaydetails`, payload).pipe(map((res) => console.log(res)));
  }

  // Get Payee Details by ID

  url = '/MSFEstimates/api/amount/payment/';

  getPayeeDetailsById(id : number)
  {
    return this.http.get<any>(this.url + id)
  }

  // Total Payment By Agent

  agentPay : any;

  totalPayByAgent(payload : any) : Observable<any>
  {
    return this.http.get<any>(`/MSFEstimates/api/amount/totalpayment?agent=${payload}`);
  }

    // Payment History By Agent

    getPurcahseHistoryByAgent(payload : any) : Observable<any>
    {
      return this.http.get<any>(`/MSFEstimates/api/amount/paymentAgent?agent=${payload}`);
    }

    // Purchase History By Agent

    getResponsebyAgent(payload : any) : Observable<any>
  {
    return this.http.get<any>(`/MSFEstimates/api/load/getLoadByAgent?agent=${payload}`);
  }

}
