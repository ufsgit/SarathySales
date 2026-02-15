import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-reports-payslip',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './reports-payslip.html',
    styleUrl: './reports-payslip.css',
})
export class ReportsPayslip {

}
