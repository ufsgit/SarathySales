import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-report-sales-report',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './report-sales-report.html',
    styleUrl: './report-sales-report.css',
})
export class ReportSalesReport {

}
