import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-vsi-list',
  standalone: true,
  imports: [CommonModule, FormsModule, UserNav, UserFooter],
  template: `
<div class="app-container">
  <app-user-nav></app-user-nav>

  <main class="page-content">
    <div class="form-center-wrapper wider-xl">
      <header class="section-header">
        <div class="header-main-row">
          <div>
            <button class="back-link" (click)="navigate('/user-dashboard')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              Back
            </button>
            <h2>VSI Bill List</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">TOTAL RECORDS</span>
            <span class="val">1,240</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <div class="list-controls">
           <div class="search-box">
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
             <input type="text" placeholder="Search bills...">
           </div>
           <div class="entries-select">
             <span>Show</span>
             <select>
               <option>10</option>
               <option>25</option>
               <option>50</option>
             </select>
             <span>entries</span>
           </div>
        </div>

        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>SI:No</th>
                <th>Customer Details</th>
                <th>Branch</th>
                <th>Sales Inv No</th>
                <th>Invoice No</th>
                <th>Invoice Date</th>
                <th>Customer GSTIN</th>
                <th class="right">Total Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <!-- Row 1 -->
              <tr>
                <td>1</td>
                <td>
                  <div class="cust-info">
                    <span class="name">Arun Kumar</span>
                    <span class="sub">+91 98471 23456</span>
                  </div>
                </td>
                <td>Kollam KTM</td>
                <td>SINV-2025-001</td>
                <td>VSI-2026-042</td>
                <td>14-02-2026</td>
                <td>32ABCDE1234F1Z5</td>
                <td class="right amount">₹ 14,500.00</td>
                <td>
                  <div class="actions">
                    <button class="icon-btn edit" title="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg></button>
                    <button class="icon-btn print" title="Print"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg></button>
                  </div>
                </td>
              </tr>
               <!-- Row 2 -->
              <tr>
                <td>2</td>
                <td>
                  <div class="cust-info">
                    <span class="name">Priya Nair</span>
                    <span class="sub">+91 98460 98765</span>
                  </div>
                </td>
                <td>Trivandrum KTM</td>
                <td>SINV-2025-089</td>
                <td>VSI-2026-041</td>
                <td>13-02-2026</td>
                <td>--</td>
                <td class="right amount">₹ 2,450.00</td>
                <td>
                  <div class="actions">
                    <button class="icon-btn edit" title="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg></button>
                    <button class="icon-btn print" title="Print"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="pagination">
          <span>Showing 1 to 2 of 2 entries</span>
          <div class="pages">
            <button disabled>Previous</button>
            <button class="active">1</button>
            <button disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  </main>
  <app-user-footer></app-user-footer>
</div>
`,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

    :host {
      --primary: #0f172a;
      --accent: #3b82f6;
      --bg: #f8fafc;
      --surface: #ffffff;
      --text-main: #111827;
      --text-muted: #6b7280;
      --border: #eef2f6;
      display: block;
    }

    .app-container { min-height: 100vh; background-color: var(--bg); font-family: 'Plus Jakarta Sans', sans-serif; color: var(--text-main); display: flex; flex-direction: column; }
    
    .top-nav { height: 60px; background: var(--surface); border-bottom: 1px solid var(--border); padding: 0 40px; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
    .nav-brand { display: flex; align-items: center; gap: 12px; }
    .logo-box { width: 34px; height: 34px; background: var(--primary); color: white; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; }
    .nav-brand h1 { font-size: 16px; font-weight: 700; margin: 0; }
    .user-pill { background: #f1f5f9; padding: 4px 12px 4px 4px; border-radius: 100px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600; font-size: 12px; }
    .avatar { width: 28px; height: 28px; background: var(--accent); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; }

    .page-content { flex: 1; padding: 30px; display: flex; justify-content: center; align-items: flex-start; }
    .form-center-wrapper { width: 100%; max-width: 1100px; padding-bottom: 40px; }
    .form-center-wrapper.wider-xl { max-width: 1300px; }

    .section-header { margin-bottom: 20px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 12px; cursor: pointer; margin-bottom: 8px; padding: 0; }
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 16px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 9px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 14px; font-weight: 700; color: var(--accent); }

    .main-form-card { background: var(--surface); padding: 24px; border-radius: 24px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }

    .list-controls { display: flex; justify-content: space-between; margin-bottom: 20px; }
    .search-box { position: relative; width: 300px; }
    .search-box svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #94a3b8; }
    .search-box input { width: 100%; padding: 10px 10px 10px 36px; border: 1px solid #e2e8f0; border-radius: 8px; outline: none; font-size: 13px; font-family: inherit; }
    .search-box input:focus { border-color: var(--accent); }
    
    .entries-select { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-muted); font-weight: 600; }
    .entries-select select { padding: 6px; border: 1px solid #e2e8f0; border-radius: 6px; outline: none; }

    .table-container { overflow-x: auto; border: 1px solid #f1f5f9; border-radius: 12px; margin-bottom: 20px; }
    .data-table { width: 100%; border-collapse: collapse; min-width: 1000px; }
    .data-table th { background: #f8fafc; text-align: left; padding: 12px 16px; font-size: 11px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .data-table td { padding: 12px 16px; border-top: 1px solid #f1f5f9; font-size: 13px; color: var(--text-main); font-weight: 500; }
    .data-table th.right, .data-table td.right { text-align: right; }
    
    .cust-info { display: flex; flex-direction: column; }
    .cust-info .name { font-weight: 600; }
    .cust-info .sub { font-size: 11px; color: var(--text-muted); }
    
    .amount { font-weight: 700; color: #10b981; font-family: monospace; }
    
    .actions { display: flex; gap: 8px; }
    .icon-btn { width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; border-radius: 6px; border: none; cursor: pointer; transition: all 0.2s; }
    .icon-btn.edit { background: #eff6ff; color: #3b82f6; }
    .icon-btn.edit:hover { background: #dbeafe; }
    .icon-btn.print { background: #f0fdf4; color: #16a34a; }
    .icon-btn.print:hover { background: #dcfce7; }

    .pagination { display: flex; justify-content: space-between; align-items: center; padding-top: 4px; }
    .pagination span { font-size: 12px; color: var(--text-muted); font-weight: 500; }
    .pages { display: flex; gap: 4px; }
    .pages button { border: 1px solid #e2e8f0; background: white; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; color: var(--text-muted); cursor: pointer; }
    .pages button.active { background: var(--primary); color: white; border-color: var(--primary); }
    .pages button:disabled { opacity: 0.5; cursor: default; }

  `]
})
export class VsiListComponent {
  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
