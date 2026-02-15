import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-purchase-invoice',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-purchase-invoice.html',
  styleUrl: './previous-purchase-invoice.css',
})
export class PreviousPurchaseInvoice {

}
