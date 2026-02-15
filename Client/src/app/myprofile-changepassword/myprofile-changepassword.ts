import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-myprofile-changepassword',
    standalone: true,
    imports: [CommonModule, FormsModule, UserNav, UserFooter],
    templateUrl: './myprofile-changepassword.html',
    styleUrls: ['./myprofile-changepassword.css']
})
export class MyProfileChangePassword {
    oldPassword = '';
    newPassword = '';
    verifyNewPassword = '';

    onSubmit() {
        if (this.newPassword !== this.verifyNewPassword) {
            alert('New passwords do not match!');
            return;
        }
        console.log('Password change submitted', {
            old: this.oldPassword,
            new: this.newPassword
        });
        // Add logic to call service here
    }

    onReset() {
        this.oldPassword = '';
        this.newPassword = '';
        this.verifyNewPassword = '';
    }
}
