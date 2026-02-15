import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-previous-gate-pass',
  standalone: true,
  imports: [UserNav, UserFooter],
  templateUrl: './previous-gate-pass.html',
  styleUrl: './previous-gate-pass.css',
})
export class PreviousGatePass {

}
