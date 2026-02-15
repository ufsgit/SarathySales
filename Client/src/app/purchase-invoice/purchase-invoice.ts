import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-purchase-invoice',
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
            <h2>Purchase Invoice (Purchase)</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">INV REF</span>
            <span class="val">PUR-2026-V11</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <div class="input-grid scrollable-form">
            <!-- Row 1 -->
            <div class="field">
              <label>Branch Name</label>
              <div class="input-wrap readonly">
                <input type="text" [value]="branchName" readonly>
              </div>
            </div>
            <div class="field">
              <label>Inv No</label>
              <div class="input-wrap">
                <input type="text" placeholder="Invoice Number">
              </div>
            </div>
            <div class="field">
              <label>Institution</label>
              <div class="input-wrap">
                <select>
                  <option>--Select--</option>
                  <option>KTM India</option>
                  <option>TVS Motors</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>RC No(supplier)</label>
              <div class="input-wrap">
                <input type="text" placeholder="RC Number">
              </div>
            </div>

            <!-- Row 2 -->
            <div class="field">
              <label>HSN Code</label>
              <div class="input-wrap">
                <input type="text" placeholder="HSN Code">
              </div>
            </div>
            <div class="field">
              <label>RC Date</label>
              <div class="input-wrap">
                <input type="date">
              </div>
            </div>
            <div class="field span-2">
              <label>Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="Supplier Address">
              </div>
            </div>

            <!-- Row 3 -->
            <div class="field">
              <label>Invoice Date</label>
              <div class="input-wrap">
                <input type="date">
              </div>
            </div>
            <div class="field">
              <label>GSTIN</label>
              <div class="input-wrap">
                <input type="text" placeholder="GST Number">
              </div>
            </div>
            <div class="field">
              <label>Basic Total</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>
            <div class="field">
              <label>Tax Total</label>
              <div class="input-wrap amount">
                <input type="text" value="0.00">
              </div>
            </div>

            <!-- Row 4 -->
            <div class="field">
              <label>Grand Total</label>
              <div class="input-wrap amount highlight-blue">
                <input type="text" value="0.00" readonly>
              </div>
            </div>
          </div>

          <!-- Product Section -->
          <div class="product-section">
            <div class="section-divider">
               <span>Item Details</span>
            </div>
            <div class="product-grid">
               <div class="field">
                  <label>Product Code</label>
                  <div class="input-wrap">
                     <select>
                        <option>--Select--</option>
                     </select>
                  </div>
               </div>
               <div class="field">
                  <label>Product Description</label>
                  <div class="input-wrap readonly">
                     <input type="text" readonly>
                  </div>
               </div>
               <div class="field">
                  <label>Chassis No</label>
                  <div class="input-wrap">
                     <input type="text">
                  </div>
               </div>
               <div class="field">
                  <label>Engine No</label>
                  <div class="input-wrap">
                     <input type="text">
                  </div>
               </div>
               <div class="field">
                  <label>Color Code</label>
                  <div class="input-wrap">
                     <select>
                        <option>--Select--</option>
                     </select>
                  </div>
               </div>
               <div class="field">
                  <label>Mfg Date</label>
                  <div class="input-wrap">
                     <input type="date">
                  </div>
               </div>
               <div class="field">
                  <label>Sale Type/Age</label>
                  <div class="input-wrap">
                     <input type="text">
                  </div>
               </div>
               <div class="field">
                  <label>Amount</label>
                  <div class="input-wrap amount">
                     <input type="text" value="0.00">
                  </div>
               </div>
            </div>
          </div>

          <div class="form-footer-actions">
            <div class="total-summary">
               <span class="lbl">Total Payable Amount</span>
               <span class="val">Rs 00.00</span>
            </div>
            <div class="primary-actions">
              <button type="button" class="history-btn">List Purchase Invoice</button>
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

    .section-header { margin-bottom: 15px; }
    .back-link { display: flex; align-items: center; gap: 6px; background: none; border: none; color: var(--text-muted); font-weight: 600; font-size: 11px; cursor: pointer; margin-bottom: 4px; padding: 0; }
    .header-main-row { display: flex; justify-content: space-between; align-items: flex-end; }
    .section-header h2 { font-size: 24px; font-weight: 800; margin: 0; letter-spacing: -0.5px; color: var(--primary); }

    .receipt-badge { text-align: right; background: white; padding: 6px 14px; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .receipt-badge .label { display: block; font-size: 8px; font-weight: 800; color: var(--text-muted); letter-spacing: 0.5px; margin-bottom: 2px; }
    .receipt-badge .val { font-family: monospace; font-size: 13px; font-weight: 700; color: var(--accent); }

    .main-form-card { background: var(--surface); padding: 24px; border-radius: 20px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }
    .receipt-form { display: flex; flex-direction: column; }
    
    .input-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; padding-bottom: 15px; }
    .scrollable-form { flex: none; }
    
    .product-section { margin-top: 15px; flex: 1; padding-right: 5px; }
    .section-divider { display: flex; align-items: center; gap: 15px; margin: 15px 0; }
    .section-divider span { font-size: 11px; font-weight: 800; color: var(--accent); letter-spacing: 1px; text-transform: uppercase; }
    .section-divider::after { content: ''; flex: 1; height: 1px; background: #f1f5f9; }

    .product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; border: 1px solid #f1f5f9; padding: 15px; border-radius: 12px; background: #fbfcfe; }

    .field { display: flex; flex-direction: column; gap: 4px; }
    .field.span-2 { grid-column: span 2; }
    .field label { font-size: 11px; font-weight: 700; color: #475569; margin-left: 2px; text-transform: uppercase; }
    
    .input-wrap { display: flex; align-items: center; gap: 8px; background: #f8fafc; border: 1.5px solid #edf2f7; padding: 8px 12px; border-radius: 10px; color: var(--text-muted); transition: all 0.2s; }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    
    .input-wrap input, .input-wrap select { border: none; background: transparent; outline: none; width: 100%; font-size: 12px; color: var(--text-main); font-family: inherit; font-weight: 600; }
    .amount input { text-align: right; color: var(--primary); }
    .highlight-blue { border-color: var(--accent); background: #f0f7ff; }

    .form-footer-actions { margin-top: 15px; padding-top: 15px; border-top: 2px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; flex-shrink: 0; }
    
    .total-summary { display: flex; flex-direction: column; }
    .total-summary .lbl { font-size: 10px; font-weight: 800; color: var(--text-muted); letter-spacing: 1px; }
    .total-summary .val { font-size: 24px; font-weight: 800; color: #10b981; }

    .primary-actions { display: flex; align-items: center; gap: 12px; }
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; }
    .submit-btn { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 13px; }

    /* Custom Scrollbar styles removed as no longer needed for inner scroll */

    @media (max-width: 1024px) {
      .input-grid, .product-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class PurchaseInvoiceComponent {
  branchName = 'SARATHY KOLLAM KTM';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
