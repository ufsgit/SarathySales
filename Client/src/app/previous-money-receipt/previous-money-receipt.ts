import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-money-receipt',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-money-receipt.html',
  styleUrl: './previous-money-receipt.css',
})
export class PreviousMoneyReceipt {

}
