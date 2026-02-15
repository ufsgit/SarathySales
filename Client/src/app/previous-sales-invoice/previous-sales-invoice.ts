import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-sales-invoice',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-sales-invoice.html',
  styleUrl: './previous-sales-invoice.css',
})
export class PreviousSalesInvoice {

}
