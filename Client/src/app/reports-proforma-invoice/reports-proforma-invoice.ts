import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-reports-proforma-invoice',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './reports-proforma-invoice.html',
    styleUrl: './reports-proforma-invoice.css',
})
export class ReportsProformaInvoice {

}
