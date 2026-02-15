import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-pay-slip',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-pay-slip.html',
  styleUrl: './previous-pay-slip.css',
})
export class PreviousPaySlip {

}
