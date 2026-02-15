import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-branch-transfer',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-branch-transfer.html',
  styleUrl: './previous-branch-transfer.css',
})
export class PreviousBranchTransfer {

}
