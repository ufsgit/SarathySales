import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-report-purchase-report',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './report-purchase-report.html',
    styleUrl: './report-purchase-report.css',
})
export class ReportPurchaseReport {

}
