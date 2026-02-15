import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-gate-pass',
  standalone: true,
  imports: [CommonModule, FormsModule, UserNav, UserFooter],
  template: `
<div class="app-container">
  <app-user-nav></app-user-nav>

  <main class="page-content">
    <div class="form-center-wrapper wider">
      <header class="section-header">
        <div class="header-main-row">
          <div>
            <button class="back-link" (click)="navigate('/user-dashboard')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              Back
            </button>
            <h2>Vehicle Selection Slip (Gate Pass)</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">PASS NO</span>
            <span class="val">{{gatePassNo}}</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <div class="input-grid scrollable-form">
            <!-- Basic Details -->
            <div class="field">
              <label>Branch Name</label>
              <div class="input-wrap readonly">
                <input type="text" [value]="branchName" readonly>
              </div>
            </div>
            <div class="field">
              <label>Gate Pass Date</label>
              <div class="input-wrap">
                <input type="date" [(ngModel)]="passDate" name="passDate">
              </div>
            </div>
            <div class="field">
              <label>Issue Type</label>
              <div class="input-wrap">
                <select [(ngModel)]="issueType" name="issueType">
                  <option value="">---Select---</option>
                  <option value="Sale">Sale</option>
                  <option value="Service">Service</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
            </div>

            <!-- Reference & Customer -->
            <div class="field">
              <label>Invoice No</label>
              <div class="input-wrap">
                <select [(ngModel)]="invoiceNo" name="invoiceNo">
                  <option value="">---Select---</option>
                  <option value="INV2026001">INV2026001</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Customer Name</label>
              <div class="input-wrap">
                <input type="text" placeholder="Full name" [(ngModel)]="customerName" name="customerName">
              </div>
            </div>
            <div class="field">
              <label>Selection Date</label>
              <div class="input-wrap">
                <input type="date" [(ngModel)]="selectionDate" name="selectionDate">
              </div>
            </div>

            <!-- Address & Bio -->
            <div class="field span-2">
              <label>Full Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="House, Street, Landmark..." [(ngModel)]="address" name="address">
              </div>
            </div>
            <div class="field">
              <label>Vehicle</label>
              <div class="input-wrap readonly">
                <input type="text" placeholder="Model name" [value]="vehicleModel" readonly>
              </div>
            </div>

            <!-- Vehicle Specs -->
            <div class="field">
              <label>Chassis Number</label>
              <div class="input-wrap readonly">
                <input type="text" placeholder="Chassis Ref" [value]="chassisNo" readonly>
              </div>
            </div>
            <div class="field">
              <label>Engine Number</label>
              <div class="input-wrap readonly">
                <input type="text" placeholder="Engine Ref" [value]="engineNo" readonly>
              </div>
            </div>
            <div class="field">
              <label>Color</label>
              <div class="input-wrap readonly">
                <input type="text" placeholder="Vehicle Color" [value]="color" readonly>
              </div>
            </div>

            <!-- Codes -->
            <div class="field">
              <label>Product Code</label>
              <div class="input-wrap readonly">
                <input type="text" placeholder="Item Code" [value]="productCode" readonly>
              </div>
            </div>
          </div>

          <div class="form-footer-actions">
            <button type="button" class="history-btn" (click)="$event.preventDefault()">List Gate Pass</button>
            <div class="primary-actions">
              <button type="button" class="discard-btn" (click)="navigate('/user-dashboard')">Discard</button>
              <button type="submit" class="submit-btn" (click)="$event.preventDefault()">
                <span>Save & Print</span>
              </button>
            </div>
          </div>
        </form>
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
    .form-center-wrapper { width: 100%; max-width: 1100px; padding-bottom: 20px; }
    .form-center-wrapper.wider { max-width: 1200px; }

    .section-header { margin-bottom: 20px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 12px; cursor: pointer; margin-bottom: 8px; padding: 0; }
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 16px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 9px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 14px; font-weight: 700; color: var(--accent); }

    .main-form-card { background: var(--surface); padding: 32px; border-radius: 24px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }
    .input-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field.span-2 { grid-column: span 2; }
    .field label { font-size: 12px; font-weight: 700; color: #475569; margin-left: 2px; }
    
    .input-wrap { display: flex; align-items: center; gap: 10px; background: #f8fafc; border: 1.5px solid #edf2f7; padding: 10px 14px; border-radius: 12px; color: var(--text-muted); transition: all 0.2s; }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    
    .input-wrap input, .input-wrap select { border: none; background: transparent; outline: none; width: 100%; font-size: 14px; color: var(--text-main); font-family: inherit; font-weight: 600; }
    
    .form-footer-actions { margin-top: 24px; padding-top: 20px; border-top: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; }
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; }
    .primary-actions { display: flex; align-items: center; gap: 12px; }
    .discard-btn { background: none; border: none; color: #94a3b8; font-weight: 700; font-size: 13px; cursor: pointer; padding: 10px 16px; }
    .submit-btn { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 13px; }

    @media (max-width: 900px) {
      .input-grid { grid-template-columns: 1fr 1fr; }
    }
  `]
})
export class GatePassComponent {
  branchName = 'SARATHY KOLLAM KTM';
  gatePassNo = 'GP2026000001';
  passDate = '';
  issueType = '';
  invoiceNo = '';
  customerName = '';
  selectionDate = '';
  address = '';
  vehicleModel = '';
  chassisNo = '';
  engineNo = '';
  color = '';
  productCode = '';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
