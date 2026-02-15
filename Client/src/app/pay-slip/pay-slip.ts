import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-pay-slip',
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
            <h2>Staff Pay Slip</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">TRANS ID</span>
            <span class="val">PS-2026-N20</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <div class="input-grid scrollable-form">
            <!-- Column 1: Pay Basic -->
            <div class="col-stack">
              <div class="field">
                <label>Branch Name</label>
                <div class="input-wrap readonly">
                   <input type="text" [value]="branchName" readonly>
                </div>
              </div>
              <div class="field">
                <label>Pay Slip No</label>
                <div class="input-wrap">
                   <input type="text" placeholder="PS20251317700799">
                </div>
              </div>
              <div class="field">
                <label>Date</label>
                <div class="input-wrap">
                   <input type="date">
                </div>
              </div>
              <div class="field">
                <label>Customer Name</label>
                <div class="input-wrap">
                   <input type="text" placeholder="Internal/Employee">
                </div>
              </div>
              <div class="field">
                <label>Vehicle Name</label>
                <div class="input-wrap">
                   <select><option>--Select--</option></select>
                </div>
              </div>
              <div class="field">
                <label>Executive</label>
                <div class="input-wrap">
                   <select><option>--Select--</option></select>
                </div>
              </div>
              <div class="field">
                <label>Remarks</label>
                 <div class="input-wrap">
                    <input type="text">
                 </div>
              </div>
              <div class="field">
                <label>Finance /Cash</label>
                 <div class="input-wrap">
                    <select><option>By Cash</option></select>
                 </div>
              </div>
              <div class="field">
                <label>Vehicle Type</label>
                 <div class="input-wrap">
                    <input type="text">
                 </div>
              </div>
            </div>

            <!-- Column 2: Comp 1 -->
            <div class="col-stack">
              <div class="field">
                <label>Vehicle Amount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Road Tax</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Insurance</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
               <div class="field">
                <label>Regn Fee</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>VP Charges</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Extended Warranty</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Service & Stamp Charges</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Fittings Amt</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>BFL Ins & Others</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Advance EMI</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>RSA Amount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Ownership Amt</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
            </div>

            <!-- Column 3: Comp 2 -->
            <div class="col-stack">
              <div class="field">
                <label>Finance Amount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Advance cash</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Bank Transfer</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Swipe</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Exchange</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Discount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>BFL Discount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Special Discount</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Dues Amt</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Gpay</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Others1</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Others2</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
              <div class="field">
                <label>Others3</label>
                <div class="input-wrap amount"><input type="number" value="0.00"></div>
              </div>
            </div>
          </div>

          <div class="form-footer-actions">
            <div class="total-summary-row">
               <div class="total-item">
                  <span class="lbl">Total Amount</span>
                  <span class="val">Rs 00.00</span>
               </div>
               <div class="total-item">
                  <span class="lbl">Balance Amount</span>
                  <span class="val">Rs 00.00</span>
               </div>
            </div>
            <div class="primary-actions">
              <button type="button" class="history-btn">List Pay Slips</button>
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
    .form-center-wrapper.wider { max-width: 1280px; }

    .section-header { margin-bottom: 15px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 12px; cursor: pointer; margin-bottom: 4px; padding: 0; }
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 24px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 16px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 9px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 14px; font-weight: 700; color: var(--accent); }

    .main-form-card { background: var(--surface); padding: 24px; border-radius: 20px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }
    .receipt-form { display: flex; flex-direction: column; }

    .input-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; padding-bottom: 15px; flex: 1; }
    .col-stack { display: flex; flex-direction: column; gap: 8px; }
    
    .field { display: flex; align-items: center; gap: 8px; justify-content: space-between; }
    .field label { font-size: 11px; font-weight: 700; color: #475569; width: 120px; text-align: right; line-height: 1.2; }
    
    .input-wrap { flex: 1; display: flex; align-items: center; gap: 8px; background: #f8fafc; border: 1px solid #edf2f7; padding: 6px 10px; border-radius: 8px; color: var(--text-muted); transition: all 0.2s; height: 32px; }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    
    .input-wrap input, .input-wrap select { border: none; background: transparent; outline: none; width: 100%; font-size: 13px; color: var(--text-main); font-family: inherit; font-weight: 600; padding: 0; }
    .amount input { text-align: right; }

    .form-footer-actions { margin-top: 15px; padding-top: 15px; border-top: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
    
    .total-summary-row { display: flex; gap: 40px; }
    .total-item { display: flex; flex-direction: column; }
    .total-item .lbl { font-size: 10px; font-weight: 800; color: var(--text-muted); letter-spacing: 1px; }
    .total-item .val { font-size: 20px; font-weight: 800; color: #10b981; }

    .primary-actions { display: flex; align-items: center; gap: 12px; }
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; }
    .submit-btn { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 13px; }

    @media (max-width: 1024px) {
      .input-grid { grid-template-columns: 1fr 1fr; }
    }
  `]
})
export class PaySlipComponent {
  branchName = 'SARATHY KOLLAM KTM';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
