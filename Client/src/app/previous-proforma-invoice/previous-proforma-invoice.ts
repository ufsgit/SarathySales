import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-previous-proforma-invoice',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './previous-proforma-invoice.html',
    styleUrl: './previous-proforma-invoice.css',
})
export class PreviousProformaInvoice {

}
