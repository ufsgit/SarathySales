import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-vsi-report',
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
            <h2>List VSI Report</h2>
          </div>
          <div class="report-badge">
            <span class="label">STATUS</span>
            <span class="val">READY</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <div class="filter-controls">
          <div class="filter-group">
            <label>Branch Name</label>
            <div class="input-wrap">
              <select>
                <option>SARATHY KOLLAM KTM (13177)</option>
                <option>SARATHY TVM KTM (13178)</option>
              </select>
            </div>
          </div>
          <div class="filter-group">
            <label>Search Option</label>
            <div class="input-wrap">
              <select>
                <option>Custom Date</option>
                <option>Today</option>
                <option>This Week</option>
              </select>
            </div>
          </div>
          <div class="filter-group">
            <label>Date From</label>
            <div class="input-wrap">
              <input type="date" value="2026-02-14">
            </div>
          </div>
          <div class="filter-group">
            <label>Date To</label>
            <div class="input-wrap">
              <input type="date" value="2026-02-14">
            </div>
          </div>
          <div class="filter-group btn">
             <button class="show-btn">Show Report</button>
          </div>
        </div>

        <div class="export-bar">
          <div class="export-options">
            <button class="export-btn excel">Excel</button>
            <button class="export-btn csv">CSV</button>
          </div>
          <div class="entries-select">
             <span>Show</span>
             <select>
               <option>10</option>
             </select>
             <span>entries</span>
          </div>
        </div>

        <div class="table-container empty-state">
          <div class="placeholder-text">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
            <p>No data available in table</p>
          </div>
          <!-- Headers shown even when empty -->
          <table class="data-table ghost">
            <thead>
              <tr>
                <th>Invoice No</th>
                <th>Invoice Date</th>
                <th>Branch Name</th>
                <th>Sale Invoice No</th>
                <th>Sale Invoice Date</th>
                <th>Customer Name</th>
                <th>Mobile Number</th>
                <th>Address</th>
                <th>Customer GSTIN</th>
                <th>Taxable Amount</th>
                <th>SGST</th>
                <th>CGST</th>
                <th>Total Taxes</th>
              </tr>
            </thead>
          </table>
        </div>
        
        <div class="pagination">
           <span>Showing 0 to 0 of 0 entries</span>
           <div class="pages">
             <button disabled>Previous</button>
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
      --orange: #f97316;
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

    .report-badge { text-align: right; background: #fff7ed; padding: 6px 16px; border-radius: 12px; border: 1px solid #fed7aa; }
    .report-badge .label { display: block; font-size: 9px; font-weight: 800; color: #9a3412; letter-spacing: 0.5px; margin-bottom: 2px; }
    .report-badge .val { font-family: monospace; font-size: 14px; font-weight: 700; color: #ea580c; }

    .main-form-card { background: var(--surface); padding: 24px; border-radius: 24px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }

    .filter-controls { display: grid; grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr; gap: 16px; align-items: end; background: #f8fafc; padding: 20px; border-radius: 16px; margin-bottom: 24px; border: 1px solid #f1f5f9; }
    .filter-group { display: flex; flex-direction: column; gap: 6px; }
    .filter-group label { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; }
    
    .input-wrap { display: flex; align-items: center; gap: 10px; background: white; border: 1px solid #e2e8f0; padding: 8px 12px; border-radius: 8px; transition: all 0.2s; }
    .input-wrap:focus-within { border-color: var(--accent); box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1); }
    .input-wrap select, .input-wrap input { width: 100%; border: none; background: transparent; outline: none; font-size: 13px; font-weight: 600; color: var(--text-main); font-family: inherit; }

    .show-btn { width: 100%; background: var(--primary); color: white; border: none; padding: 10px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; height: 38px; }
    .show-btn:hover { background: #1e293b; }

    .export-bar { display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center; }
    .export-options { display: flex; gap: 8px; }
    .export-btn { padding: 8px 16px; border-radius: 6px; font-size: 12px; font-weight: 700; cursor: pointer; border: 1px solid transparent; }
    .export-btn.excel { background: #dcfce7; color: #166534; border-color: #bbf7d0; }
    .export-btn.csv { background: #f1f5f9; color: #475569; border-color: #e2e8f0; }
    
    .entries-select { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-muted); font-weight: 600; }
    .entries-select select { padding: 4px; border: 1px solid #e2e8f0; border-radius: 4px; outline: none; }

    .table-container { border: 1px solid #f1f5f9; border-radius: 12px; margin-bottom: 20px; overflow-x: auto; min-height: 200px; display: flex; flex-direction: column; }
    .empty-state { align-items: center; justify-content: center; background: #fdfdfd; position: relative; }
    .placeholder-text {text-align: center; color: #cbd5e1; padding: 40px; }
    .placeholder-text svg { margin-bottom: 10px; }
    .placeholder-text p { font-size: 14px; font-weight: 500; margin: 0; }

    .data-table.ghost { position: absolute; top: 0; left: 0; width: 100%; opacity: 0.5; pointer-events: none; }
    .data-table th { background: #f8fafc; text-align: left; padding: 10px 12px; font-size: 10px; font-weight: 800; color: #94a3b8; text-transform: uppercase; white-space: nowrap; border-bottom: 1px solid #f1f5f9; }

    .pagination { display: flex; justify-content: space-between; align-items: center; padding-top: 4px; }
    .pagination span { font-size: 12px; color: var(--text-muted); font-weight: 500; }
    .pages { display: flex; gap: 4px; }
    .pages button { border: 1px solid #e2e8f0; background: white; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; color: var(--text-muted); cursor: pointer; }
    .pages button:disabled { opacity: 0.5; cursor: default; }
    
    @media (max-width: 900px) {
       .filter-controls { grid-template-columns: 1fr; gap: 12px; }
    }
  `]
})
export class VsiReportComponent {
  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
