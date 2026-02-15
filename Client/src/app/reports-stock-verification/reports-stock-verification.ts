import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-reports-stock-verification',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './reports-stock-verification.html',
    styleUrl: './reports-stock-verification.css',
})
export class ReportsStockVerification {

}
