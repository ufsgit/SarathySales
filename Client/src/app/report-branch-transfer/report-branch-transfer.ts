import { Component } from '@angular/core';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
    selector: 'app-report-branch-transfer',
    standalone: true,
    imports: [UserNav, UserFooter],
    templateUrl: './report-branch-transfer.html',
    styleUrl: './report-branch-transfer.css',
})
export class ReportBranchTransfer {

}
