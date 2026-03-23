import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {

  constructor(private http : HttpClient) { }

  getAgentsFromLoad()
  {
    return this.http.get<any>(`/MSFEstimates/api/load/listofAgents`);
  }

  getResponsebyAgent(payload : any) : Observable<any>
  {
    return this.http.get<any>(`/MSFEstimates/api/load/getLoadByAgent?agent=${payload}`);
  }

  getLoadDetailsById(payload : any)
  {
    // let url = '/MSFEstimates/api/load/get/';
    return this.http.get<any>(`/MSFEstimates/api/load/get?loadId=${payload}`);
  }

  pdfLoadDetailsByLoad(payload : any)
  {
    let options : any = {
      observe : 'response',
      responseType : 'blob',
    };
    return this.http.get<any>(`/MSFEstimates/api/reports/exportLoad?loadId=${payload}`, options);
  }

  pdfLoadDetailsByAgent(payload : any) : Observable<any>
  {
    let options : any = {
      observe : 'response',
      responseType : 'blob',
    };
    return this.http.get<any>(`/MSFEstimates/api/reports/export?agent=${payload}`, options);
  }

  balance(payload : any)
  {
    return this.http.get<any>(`/MSFEstimates/api/amount/balance?agent=${payload}`);
  }

  getData() : Promise<any>{
    return this.http.get('https://jsonplaceholder.typicode.com/todos').
    toPromise();
    //https://jsonplaceholder.typicode.com/todos
  }

}
