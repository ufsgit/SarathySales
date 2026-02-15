import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserNav } from '../user-nav/user-nav';
import { UserFooter } from '../user-footer/user-footer';

@Component({
  selector: 'app-vsi-invoice',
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
            <h2>VSI Tax Invoice</h2>
          </div>
          <div class="receipt-badge">
            <span class="label">INVOICE NO</span>
            <span class="val">{{invoiceNo}}</span>
          </div>
        </div>
      </header>

      <div class="main-form-card">
        <form class="receipt-form">
          <!-- Header Details -->
          <div class="input-grid">
            <div class="field">
              <label>Branch Name</label>
              <div class="input-wrap readonly">
                <input type="text" [value]="branchName" readonly>
              </div>
            </div>
            <div class="field">
              <label>Sales Invoice No</label>
              <div class="input-wrap">
                <input type="text" placeholder="Invoice Ref" [(ngModel)]="salesInvoiceNo" name="salesInvoiceNo">
              </div>
            </div>
            <div class="field">
              <label>Customer Name</label>
              <div class="input-wrap">
                <input type="text" placeholder="Full Name" [(ngModel)]="customerName" name="customerName">
              </div>
            </div>
            <div class="field span-full">
              <label>Customer Address</label>
              <div class="input-wrap">
                <input type="text" placeholder="Complete Address" [(ngModel)]="address" name="address">
              </div>
            </div>
            
            <!-- Row 2 -->
            <div class="field">
              <label>Invoice No</label>
              <div class="input-wrap readonly">
                <input type="text" [value]="invoiceNo" readonly>
              </div>
            </div>
            <div class="field">
              <label>Customer GSTIN</label>
              <div class="input-wrap">
                <input type="text" placeholder="GST Number" [(ngModel)]="gstin" name="gstin">
              </div>
            </div>
            <div class="field">
              <label>Mobile Number</label>
              <div class="input-wrap">
                <input type="text" placeholder="10-digit Mobile" [(ngModel)]="mobile" name="mobile">
              </div>
            </div>
            <div class="field">
              <label>Invoice Date</label>
              <div class="input-wrap">
                <input type="date" [(ngModel)]="invoiceDate" name="invoiceDate">
              </div>
            </div>
          </div>

          <!-- Total Amount Divider -->
          <div class="total-banner">
            <span class="lbl">Total Payable Amount :</span>
            <span class="val">Rs {{totalAmount.toFixed(2)}}</span>
          </div>

          <!-- Items Table -->
          <div class="items-table-container">
             <table class="items-table">
               <thead>
                 <tr>
                   <th style="width: 20%">Particular</th>
                   <th>Rate</th>
                   <th>Taxable Amt</th>
                   <th>SGST %</th>
                   <th>SGST Amt</th>
                   <th>CGST %</th>
                   <th>CGST Amt</th>
                   <th>CESS %</th>
                   <th>CESS Amt</th>
                   <th>Amount</th>
                   <th style="width: 40px"></th>
                 </tr>
               </thead>
               <tbody>
                 <tr *ngFor="let item of items; let i = index">
                   <td><div class="input-wrap table-in"><input type="text" [(ngModel)]="item.particular" [name]="'part'+i"></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.rate" [name]="'rate'+i" (change)="calculateTotal()"></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.taxable" [name]="'tax'+i" readonly></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.sgstPer" [name]="'sgstP'+i"></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.sgstAmt" [name]="'sgstA'+i" readonly></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.cgstPer" [name]="'cgstP'+i"></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.cgstAmt" [name]="'cgstA'+i" readonly></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.cessPer" [name]="'cessP'+i"></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.cessAmt" [name]="'cessA'+i" readonly></div></td>
                   <td><div class="input-wrap table-in"><input type="number" [(ngModel)]="item.amount" [name]="'amt'+i" readonly></div></td>
                   <td>
                     <button class="remove-btn" (click)="removeItem(i)">-</button>
                   </td>
                 </tr>
               </tbody>
             </table>
             <div class="add-row">
               <button type="button" class="add-btn" (click)="addItem()">+ Add Item</button>
             </div>
             
             <!-- Totals Row -->
             <div class="summary-grid">
               <div class="sum-item"><span>Total</span></div>
               <div class="sum-item val">{{totalTaxable.toFixed(2)}}</div>
               <div class="sum-item val">{{totalSgst.toFixed(2)}}</div>
               <div class="sum-item val">{{totalCgst.toFixed(2)}}</div>
               <div class="sum-item val">{{totalCess.toFixed(2)}}</div>
               <div class="sum-item big-val">{{totalAmount.toFixed(2)}}</div>
             </div>
          </div>

          <div class="form-footer-actions">
            <button type="button" class="history-btn">Bill History</button>
            <div class="primary-actions">
              <button type="button" class="action-btn btn-red" (click)="$event.preventDefault()">
                <span>Print</span>
              </button>
              <button type="submit" class="submit-btn" (click)="$event.preventDefault()">
                <span>Save Bill</span>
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
      --btn-red: #dc2626;
      --btn-orange: #f97316;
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

    .main-form-card { background: var(--surface); padding: 32px; border-radius: 24px; border: 1px solid var(--border); box-shadow: 0 10px 25px -5px rgba(0,0,0,0.04); }
    
    .input-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field.span-full { grid-column: span 4; }
    .field label { font-size: 12px; font-weight: 700; color: #475569; margin-left: 2px; }
    
    .input-wrap { display: flex; align-items: center; gap: 10px; background: #f8fafc; border: 1.5px solid #edf2f7; padding: 8px 12px; border-radius: 10px; color: var(--text-muted); transition: all 0.2s; }
    .input-wrap:focus-within { background: white; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08); color: var(--accent); }
    .input-wrap.readonly { background: #f1f5f9; border-color: #f1f5f9; color: #94a3b8; }
    .input-wrap input { border: none; background: transparent; outline: none; width: 100%; font-size: 13px; color: var(--text-main); font-family: inherit; font-weight: 600; }

    .total-banner { background: #f8fafc; padding: 16px; border-radius: 12px; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }
    .total-banner .lbl { font-size: 14px; font-weight: 700; color: var(--text-main); }
    .total-banner .val { font-size: 18px; font-weight: 800; color: var(--text-main); }

    /* Table Styles */
    .items-table-container { margin-bottom: 30px; overflow-x: auto; }
    .items-table { width: 100%; border-collapse: collapse; min-width: 900px; }
    .items-table th { text-align: left; font-size: 11px; color: #64748b; padding: 0 8px 8px; font-weight: 700; }
    .items-table td { padding: 4px; vertical-align: top; }
    
    .input-wrap.table-in { padding: 6px 8px; border-radius: 6px; border-width: 1px; background: white; }
    .input-wrap.table-in input { font-size: 12px; }

    .remove-btn { background: #fee2e2; border: none; width: 24px; height: 24px; border-radius: 6px; color: #dc2626; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    
    .add-row { margin-top: 10px; display: flex; justify-content: flex-end; }
    .add-btn { background: #f0f9ff; color: #0284c7; border: 1px dashed #bae6fd; padding: 8px 16px; border-radius: 8px; font-weight: 600; font-size: 12px; cursor: pointer; }
    .add-btn:hover { background: #e0f2fe; }

    .summary-grid { display: flex; border-top: 2px solid #e2e8f0; margin-top: 16px; padding-top: 16px; gap: 20px; justify-content: flex-end; }
    .sum-item { font-size: 12px; font-weight: 700; color: #64748b; }
    .sum-item.val { color: var(--text-main); min-width: 80px; text-align: right; }
    .sum-item.big-val { font-size: 16px; color: var(--text-main); min-width: 100px; text-align: right; }

    .form-footer-actions { margin-top: 24px; padding-top: 20px; border-top: 1px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; }
    .history-btn { background: #f1f5f9; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; color: #64748b; font-size: 12px; cursor: pointer; transition: all 0.2s; }
    .primary-actions { display: flex; align-items: center; gap: 12px; }
    
    .action-btn { border: none; padding: 12px 24px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 13px; color: white; transition: all 0.2s; }
    .btn-red { background: var(--btn-red); }
    .btn-red:hover { background: #b91c1c; }
    
    .submit-btn { background: var(--btn-orange); color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .submit-btn:hover { background: #ea580c; }
    
    @media (max-width: 1024px) {
       .input-grid { grid-template-columns: 1fr 1fr; }
       .field.span-full { grid-column: span 2; }
    }
  `]
})
export class VsiInvoiceComponent {
  branchName = 'SARATHY KOLLAM KTM';
  invoiceNo = 'VSI2026131770001';
  invoiceDate = '2026-02-14';

  salesInvoiceNo = '';
  customerName = '';
  address = '';
  gstin = '';
  mobile = '';

  items = [
    { particular: '', rate: 0, taxable: 0, sgstPer: 0, sgstAmt: 0, cgstPer: 0, cgstAmt: 0, cessPer: 0, cessAmt: 0, amount: 0 }
  ];

  totalTaxable = 0;
  totalSgst = 0;
  totalCgst = 0;
  totalCess = 0;
  totalAmount = 0;

  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }

  addItem() {
    this.items.push({ particular: '', rate: 0, taxable: 0, sgstPer: 0, sgstAmt: 0, cgstPer: 0, cgstAmt: 0, cessPer: 0, cessAmt: 0, amount: 0 });
  }

  removeItem(index: number) {
    if (this.items.length > 1) {
      this.items.splice(index, 1);
      this.calculateTotal();
    }
  }

  calculateTotal() {
    // simplified calculation for UI demo
    this.totalTaxable = 0;
    this.totalAmount = 0;

    this.items.forEach(item => {
      item.taxable = item.rate; // Simplified
      item.amount = item.rate; // Simplified
      this.totalTaxable += item.taxable;
      this.totalAmount += item.amount;
    });
  }
}
