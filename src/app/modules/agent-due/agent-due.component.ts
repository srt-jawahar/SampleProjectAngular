import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTable } from '@angular/material/table';
import { DisplayDataSource, DisplayItem } from 'src/app/display/display-datasource';

@Component({
  selector: 'app-agent-due',
  templateUrl: './agent-due.component.html',
  styleUrls: ['./agent-due.component.scss']
})
export class AgentDueComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<DisplayItem>;
  dataSource: DisplayDataSource;
  constructor() {
    this.dataSource = new DisplayDataSource();
   }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;
  }

  displayedColumns = ['name', 'id'];

}
