import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-reports-money-receipt',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './reports-money-receipt.html',
    styleUrl: './reports-money-receipt.css',
})
export class ReportsMoneyReceipt {

}
