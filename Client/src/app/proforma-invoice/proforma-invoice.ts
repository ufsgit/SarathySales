import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-proforma-invoice',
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
            <h2>Proforma Invoice (Quote)</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">QUOTE REF</span>
            <span class="val">PI-2026-X12</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <!-- Metadata Entries -->
          <div class="input-grid metadata-grid">
            <div class="field">
              <label>Branch Name</label>
              <div class="input-wrap readonly">
                <input type="text" [value]="branchName" readonly>
              </div>
            </div>
            <div class="field">
              <label>Quotation No</label>
              <div class="input-wrap">
                <input type="text" placeholder="QIX-0000">
              </div>
            </div>
            <div class="field">
              <label>Payment Mode</label>
              <div class="input-wrap">
                <select>
                  <option>---Select---</option>
                  <option>Cash</option>
                  <option>Card</option>
                  <option>Online</option>
                  <option>Finance</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Date</label>
              <div class="input-wrap">
                <input type="date">
              </div>
            </div>

            <div class="field span-2">
              <label>Customer Name</label>
              <div class="input-wrap">
                <input type="text" placeholder="Individual or Company name">
              </div>
            </div>
            <div class="field">
              <label>Contact No</label>
              <div class="input-wrap">
                <input type="text" placeholder="+91 00000 00000">
              </div>
            </div>
            <div class="field">
              <label>Reference</label>
              <div class="input-wrap">
                <input type="text" placeholder="Source/Ref">
              </div>
            </div>

            <div class="field span-2">
              <label>Customer Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="Building, Street, Area...">
              </div>
            </div>
            <div class="field">
              <label>Executive</label>
              <div class="input-wrap">
                <select>
                  <option>---Select---</option>
                  <option>Staff A</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Product/Pricing Line -->
          <div class="pricing-detail-section">
            <div class="section-header-compact">
               <span>Line Item Details</span>
            </div>
            <div class="pricing-grid">
               <div class="field">
                  <label>Product Code</label>
                  <div class="input-wrap">
                     <select><option>--Select--</option></select>
                  </div>
               </div>
               <div class="field">
                  <label>Product Description</label>
                  <div class="input-wrap readonly">
                     <input type="text" readonly>
                  </div>
               </div>
               <div class="field">
                  <label>Basic Price</label>
                  <div class="input-wrap amount">
                     <input type="number" value="0">
                  </div>
               </div>
               <div class="field">
                  <label>Qty</label>
                  <div class="input-wrap">
                     <input type="number" value="1">
                  </div>
               </div>
               <div class="field">
                  <label>Taxable Amt</label>
                  <div class="input-wrap amount readonly">
                     <input type="text" value="0.00" readonly>
                  </div>
               </div>
               <div class="field">
                  <label>SGST</label>
                  <div class="input-wrap amount">
                     <input type="text" value="0.00">
                  </div>
               </div>
               <div class="field">
                  <label>CGST</label>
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
          </div>

          <!-- Final Summary Table -->
          <div class="form-summary-wrapper">
             <div class="summary-col">
                <div class="field horizontal">
                   <label>Total Item Amount</label>
                   <div class="input-wrap amount readonly"><input type="text" value="0.00" readonly></div>
                </div>
                <div class="field horizontal">
                   <label>Missell-1</label>
                   <div class="input-wrap amount"><input type="text" value="0.00"></div>
                </div>
                <div class="field horizontal">
                   <label>Missell-2</label>
                   <div class="input-wrap amount"><input type="text" value="0.00"></div>
                </div>
                <div class="field horizontal">
                   <label>Less (Discount)</label>
                   <div class="input-wrap amount"><input type="text" value="0.00"></div>
                </div>
             </div>
             
             <div class="summary-actions-pane">
                <div class="total-payable">
                   <span class="label">Grand Total : Rs</span>
                   <span class="val">00.00</span>
                </div>
                <div class="action-row">
                   <button type="button" class="history-btn">List Proforma Invoice</button>
                   <button type="submit" class="submit-btn" (click)="$event.preventDefault()">Save & Print</button>
                </div>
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
    .metadata-grid { border-bottom: 1px solid #f1f5f9; margin-bottom: 15px; flex: none; }
    
    .pricing-detail-section { flex: none; margin-bottom: 15px; }
    .section-header-compact { display: flex; align-items: center; gap: 15px; margin-bottom: 12px; }
    .section-header-compact span { font-size: 10px; font-weight: 800; color: var(--accent); letter-spacing: 1px; text-transform: uppercase; }
    .section-header-compact::after { content: ''; flex: 1; height: 1px; background: #f1f5f9; }
    
    .pricing-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; background: #fbfcfe; padding: 15px; border-radius: 12px; border: 1px solid #f1f5f9; }

    .form-summary-wrapper { display: flex; gap: 40px; border-top: 1px solid #f1f5f9; padding-top: 20px; }
    .summary-col { flex: 1; display: flex; flex-direction: column; gap: 8px; max-width: 400px; }
    
    .field { display: flex; flex-direction: column; gap: 4px; }
    .field.span-2 { grid-column: span 2; }
    .field.horizontal { flex-direction: row; align-items: center; justify-content: space-between; }
    .field label { font-size: 10px; font-weight: 700; color: #94a3b8; margin-left: 2px; text-transform: uppercase; }
    .field.horizontal label { font-size: 11px; color: #475569; width: 150px; text-align: left; }
    
    .input-wrap { display: flex; align-items: center; gap: 8px; background: #f8fafc; border: 1.5px solid #edf2f7; padding: 8px 12px; border-radius: 10px; color: var(--text-muted); }
    .input-wrap input, .input-wrap select { border: none; background: transparent; outline: none; width: 100%; font-size: 12px; color: var(--text-main); font-family: inherit; font-weight: 600; }
    .amount input { text-align: right; color: var(--primary); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }

    .summary-actions-pane { flex: 1; display: flex; flex-direction: column; align-items: flex-end; justify-content: center; }
    .total-payable { margin-bottom: 24px; text-align: right; font-family: 'Outfit', sans-serif; }
    .total-payable .label { font-size: 18px; font-weight: 700; color: var(--text-muted); }
    .total-payable .val { font-size: 32px; font-weight: 800; color: #10b981; margin-left: 10px; }
    
    .action-row { display: flex; gap: 12px; }
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; }
    .submit-btn { background: var(--primary); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer; }

    @media (max-width: 1024px) {
      .input-grid, .pricing-grid { grid-template-columns: repeat(2, 1fr); }
      .form-summary-wrapper { flex-direction: column; }
    }
  `]
})
export class ProformaInvoiceComponent {
  branchName = 'SARATHY KOLLAM KTM';

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
}
