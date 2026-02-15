import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-sales-invoice',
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
            <h2>Vehicle Sales Invoice</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">INV REF</span>
            <span class="val">{{invoiceNo}}</span>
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
              <label>Invoice Date</label>
              <div class="input-wrap readonly">
                <input type="text" value="14-02-2026" readonly>
              </div>
            </div>
            <div class="field">
              <label>Issue Type</label>
              <div class="input-wrap">
                <select>
                  <option>---Select---</option>
                  <option>Retail Sale</option>
                  <option>Institutional</option>
                </select>
              </div>
            </div>

            <!-- Customer Details -->
            <div class="field">
              <label>Mobile Number</label>
              <div class="input-wrap">
                <input type="text" placeholder="Contact mobile">
              </div>
            </div>
            <div class="field">
              <label>Age</label>
              <div class="input-wrap">
                <input type="text" placeholder="Yrs">
              </div>
            </div>
            <div class="field">
              <label>CDMS Number</label>
              <div class="input-wrap">
                <input type="text" placeholder="CDMS Ref">
              </div>
            </div>

            <!-- More Client Info -->
            <div class="field">
              <label>Father / Husband Name</label>
              <div class="input-wrap">
                <input type="text" placeholder="Guardian name">
              </div>
            </div>
            <div class="field">
              <label>Area</label>
              <div class="input-wrap">
                <input type="text" placeholder="Locality">
              </div>
            </div>
            <div class="field">
              <label>Place</label>
              <div class="input-wrap">
                <input type="text" placeholder="City/Town">
              </div>
            </div>

            <div class="field span-2">
              <label>Full Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="House, Street, Landmark...">
              </div>
            </div>
            <div class="field">
              <label>Pin Code</label>
              <div class="input-wrap">
                <input type="text" placeholder="600XXX">
              </div>
            </div>

            <!-- Vehicle Details -->
            <div class="field">
              <label>Chassis Number</label>
              <div class="input-wrap">
                <select>
                  <option>---Select No---</option>
                  <option>MD2XXXXXXXX001</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Engine Number</label>
              <div class="input-wrap">
                <input type="text" placeholder="ENG Ref">
              </div>
            </div>
            <div class="field">
              <label>Vehicle Model</label>
              <div class="input-wrap">
                <input type="text" placeholder="Model name">
              </div>
            </div>

            <div class="field">
              <label>Color</label>
              <div class="input-wrap">
                <input type="text" placeholder="Color code/name">
              </div>
            </div>
            <div class="field">
              <label>P.Code</label>
              <div class="input-wrap">
                <input type="text" placeholder="Parts code">
              </div>
            </div>
            <div class="field">
              <label>HSN Code</label>
              <div class="input-wrap">
                <input type="text" placeholder="8711">
              </div>
            </div>

            <!-- Administrative -->
            <div class="field">
              <label>Hypothication</label>
              <div class="input-wrap">
                <select>
                  <option>---Select---</option>
                  <option>HDFC Bank</option>
                  <option>None</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Executive Name</label>
              <div class="input-wrap">
                <select>
                  <option>---Select---</option>
                  <option>Staff Member A</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Registration</label>
              <div class="input-wrap">
                <input type="text" placeholder="Log details">
              </div>
            </div>
            
            <div class="field">
              <label>GSTIN</label>
              <div class="input-wrap">
                <input type="text" placeholder="32AAAAA0000A1Z5">
              </div>
            </div>
            <div class="field">
              <label>Receipt No</label>
              <div class="input-wrap">
                <input type="text" placeholder="Ref Receipt">
              </div>
            </div>
            <div class="field">
              <label>Finance Dues</label>
              <div class="input-wrap">
                <input type="text" placeholder="Outstanding">
              </div>
            </div>

            <!-- Calculation Row -->
            <div class="field">
              <label>Basic Amount</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
            <div class="field">
              <label>Discount</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
            <div class="field">
              <label>Taxable Amount</label>
              <div class="input-wrap amount highlight-blue">
                <input type="text" value="0.00" readonly>
              </div>
            </div>

            <div class="field">
              <label>SGST(9%)</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
            <div class="field">
              <label>CGST(9%)</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
            <div class="field">
              <label>CESS</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
          </div>

          <div class="form-footer-actions">
            <div class="total-summary">
               <span class="lbl">TOTAL AMOUNT</span>
               <span class="val">₹ 0.00</span>
            </div>
            <div class="primary-actions">
              <button type="button" class="view-btn">View Log</button>
              <button type="submit" class="submit-btn" (click)="$event.preventDefault()">
                <span>Save & Print Invoice</span>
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

    .section-header { margin-bottom: 15px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 11px; cursor: pointer; margin-bottom: 4px; padding: 0; }
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 24px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 14px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 8px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 13px; font-weight: 700; color: var(--accent); }

    .main-form-card { background: var(--surface); padding: 24px; border-radius: 20px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }
    .receipt-form { display: flex; flex-direction: column; }
    
    .input-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 16px; padding-bottom: 15px; flex: 1; }
    .field { display: flex; flex-direction: column; gap: 4px; }
    .field.span-2 { grid-column: span 2; }
    .field label { font-size: 11px; font-weight: 700; color: #475569; margin-left: 2px; text-transform: uppercase; }
    
    .input-wrap { display: flex; align-items: center; gap: 8px; background: #f8fafc; border: 1.5px solid #edf2f7; padding: 8px 12px; border-radius: 10px; color: var(--text-muted); transition: all 0.2s; }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    
    .input-wrap input, .input-wrap select { border: none; background: transparent; outline: none; width: 100%; font-size: 13px; color: var(--text-main); font-family: inherit; font-weight: 600; }
    .amount input { text-align: right; color: var(--primary); }
    .highlight-blue { border-color: var(--accent); background: #f0f7ff; }

    .form-footer-actions { margin-top: 15px; padding-top: 15px; border-top: 2px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
    
    .total-summary { display: flex; flex-direction: column; }
    .total-summary .lbl { font-size: 10px; font-weight: 800; color: var(--text-muted); letter-spacing: 1px; }
    .total-summary .val { font-size: 24px; font-weight: 800; color: #10b981; }

    .primary-actions { display: flex; align-items: center; gap: 12px; }
    .view-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; transition: all 0.2s; }
    .submit-btn { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 13px; transition: all 0.2s; }
    .submit-btn:hover { background: #1e293b; }

    /* Custom Scrollbar */
    .input-grid::-webkit-scrollbar { width: 6px; }
    .input-grid::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }

    @media (max-width: 900px) {
      .input-grid { grid-template-columns: 1fr 1fr; }
      .app-container { overflow-y: auto; height: auto; }
      .main-form-card { height: auto; }
    }
  `]
})
export class SalesInvoiceComponent {
  branchName = 'SARATHY KOLLAM KTM';
  invoiceNo = 'VSI2025131770283';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
