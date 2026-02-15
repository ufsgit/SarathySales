import { Component } from '@angular/core';
import { UserNav } from "../user-nav/user-nav";
import { UserFooter } from "../user-footer/user-footer";

@Component({
  selector: 'app-user-home',
  imports: [UserNav, UserFooter],
  templateUrl: './user-home.html',
  styleUrl: './user-home.css',
})
export class UserHome {
  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
