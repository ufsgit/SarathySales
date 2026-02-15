import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-money-receipt',
  standalone: true,
  imports: [CommonModule, FormsModule, UserNav, UserFooter],
  template: `
<div class="app-container">
  <app-user-nav></app-user-nav>

  <main class="page-content">
    <div class="form-center-wrapper">
      <header class="section-header">
        <div class="header-main-row">
          <div>
            <button class="back-link" (click)="navigate('/user-dashboard')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              Back
            </button>
            <h2>New Money Receipt</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">RECEIPT NO</span>
            <span class="val">{{receiptNo}}</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <div class="input-grid">
            <!-- Row 1 -->
            <div class="field">
              <label>Branch / Outlet</label>
              <div class="input-wrap readonly">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <input type="text" [value]="branchName" readonly>
              </div>
            </div>
            <div class="field">
              <label>Issue Date</label>
              <div class="input-wrap readonly">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                <input type="text" [value]="receiptDate" readonly>
              </div>
            </div>
            <div class="field">
              <label>Customer Name</label>
              <div class="input-wrap">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <input type="text" placeholder="Full name" [(ngModel)]="customerName" name="customerName">
              </div>
            </div>

            <!-- Row 2 -->
            <div class="field">
              <label>Phone Number</label>
              <div class="input-wrap">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.38-2.38a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <input type="text" placeholder="Contact number" [(ngModel)]="phone" name="phone">
              </div>
            </div>
            <div class="field">
              <label>Payment Method</label>
              <div class="input-wrap">
                <select [(ngModel)]="paymentMethod" name="paymentMethod">
                  <option value="Cash">Cash Transaction</option>
                  <option value="Online">Online Transfer</option>
                  <option value="Cheque">Bank Cheque</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Amount (INR)</label>
              <div class="input-wrap amount-field">
                <span class="currency-symbol">₹</span>
                <input type="number" placeholder="0.00" [(ngModel)]="amount" name="amount">
              </div>
            </div>

            <!-- Row 3 -->
            <div class="field span-2">
              <label>Primary Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="Street, Building, Landmark..." [(ngModel)]="address" name="address">
              </div>
            </div>
            <div class="field">
              <label>Reason / Reference</label>
              <div class="input-wrap">
                <input type="text" placeholder="Service, Booking, etc." [(ngModel)]="reason" name="reason">
              </div>
            </div>
          </div>

          <div class="form-footer-actions">
            <button type="button" class="history-btn" (click)="navigate('/previous-bill')">View History</button>
            <div class="primary-actions">
              <button type="button" class="discard-btn" (click)="navigate('/user-dashboard')">Discard</button>
              <button type="submit" class="submit-btn" (click)="$event.preventDefault()">
                <span>Generate & Print</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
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
    }

    .app-container {
      height: 100vh;
      background-color: var(--bg);
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: var(--text-main);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* Navigation */
    .top-nav {
      height: 60px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 0 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }
    .nav-brand { display: flex; align-items: center; gap: 12px; }
    .logo-box { width: 34px; height: 34px; background: var(--primary); color: white; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 18px; }
    .nav-brand h1 { font-size: 16px; font-weight: 700; margin: 0; }
    .user-pill {
      background: #f1f5f9;
      padding: 4px 12px 4px 4px;
      border-radius: 100px;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 12px;
    }
    .avatar { width: 28px; height: 28px; background: var(--accent); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; }

    /* Page Content */
    .page-content { flex: 1; padding: 20px; overflow: hidden; display: flex; justify-content: center; align-items: center; }
    .form-center-wrapper { width: 100%; max-width: 1100px; }

    .section-header { margin-bottom: 20px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 12px; cursor: pointer; margin-bottom: 8px; padding: 0; }
    
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 16px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 9px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 14px; font-weight: 700; color: var(--accent); }

    .main-form-card {
      background: var(--surface);
      padding: 32px;
      border-radius: 24px;
      border: 1px solid var(--border);
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04);
    }

    .input-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field.span-2 { grid-column: span 2; }
    
    .field label { font-size: 12px; font-weight: 700; color: #475569; margin-left: 2px; }
    
    .input-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #f8fafc;
      border: 1.5px solid #edf2f7;
      padding: 10px 14px;
      border-radius: 12px;
      color: var(--text-muted);
      transition: all 0.2s;
    }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    
    .input-wrap input, .input-wrap select {
      border: none;
      background: transparent;
      outline: none;
      width: 100%;
      font-size: 14px;
      color: var(--text-main);
      font-family: inherit;
      font-weight: 600;
    }
    .input-wrap input::placeholder { color: #cbd5e1; font-weight: 400; }
    
    .amount-field input { font-size: 16px; font-weight: 800; color: var(--primary); }
    .currency-symbol { font-size: 14px; font-weight: 800; color: var(--text-muted); }

    .form-footer-actions {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid #f1f5f9;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; transition: all 0.2s; }
    .history-btn:hover { background: #e2e8f0; color: var(--primary); }
    
    .primary-actions { display: flex; align-items: center; gap: 12px; }
    .discard-btn { background: none; border: none; color: #94a3b8; font-weight: 700; font-size: 13px; cursor: pointer; padding: 10px 16px; border-radius: 10px; transition: all 0.2s; }
    .discard-btn:hover { color: #ef4444; background: #fef2f2; }

    .submit-btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 12px 28px;
      border-radius: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    .submit-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 15px -3px rgba(15, 23, 42, 0.2); background: #1e293b; }

    @media (max-width: 900px) {
      .input-grid { grid-template-columns: 1fr 1fr; }
      .field.span-2 { grid-column: span 1; }
      .app-container { overflow-y: auto; height: auto; }
    }
  `]
})
export class MoneyReceiptComponent {
  branchName = 'SARATHY KOLLAM KTM';
  receiptNo = 'RI20261317700001';
  receiptDate = '02-02-2026';

  // Form Models
  customerName = '';
  phone = '';
  address = '';
  paymentMethod = 'Cash';
  amount: number | null = null;
  reason = '';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
