import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [],
  template: `
<div class="page-wrapper">
  <main class="split-card">
    <div class="card-inner">
      <!-- Left Visual Panel -->
      <section class="visual-side">
        <div class="image-overlay"></div>
        <div class="visual-content">
          <div class="brand-badge">PREMIUM SERVICES</div>
          <h1 class="brand-signature">Sarathy Motors</h1>
          <p class="brand-subtext">Authorized Dealership & Service Excellence Portal.</p>
          <div class="status-pill">
            <span class="dot"></span> Authorized Access
          </div>
        </div>
      </section>

      <!-- Right Interaction Panel -->
      <section class="interaction-side">
        <div class="panel-content">
          <header class="panel-header">
            <div class="user-profile">
              <div class="avatar-circle">SB</div>
              <div class="profile-info">
                <h2>Welcome back</h2>
                <p>Manage your account and services</p>
              </div>
            </div>
            <button class="logout-btn" (click)="logout()">
              <span class="logout-icon">⎋</span> Logout
            </button>
          </header>

          <div class="dashboard-scroll-area">
            <!-- Group 1: CORE OPERATIONS -->
            <div class="grid-section">
              <div class="section-indicator">
                <span>CORE OPERATIONS</span>
                <div class="line"></div>
              </div>
              <div class="action-grid">
                <div class="action-card" (click)="navigate('/money-receipt')">
                  <div class="card-icon-container money">₹</div>
                  <h3>Money Receipt</h3>
                  <p>Issue payment confirmation vouchers.</p>
                </div>
                <div class="action-card" (click)="navigate('/sales-invoice')">
                  <div class="card-icon-container sales">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                  </div>
                  <h3>Sales Invoice</h3>
                  <p>Generate vehicle delivery invoices.</p>
                </div>
                <div class="action-card" (click)="navigate('/vehicle-enquiry')">
                  <div class="card-icon-container enquiry">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  </div>
                  <h3>Vehicle Enquiry</h3>
                  <p>Search and manage vehicle records.</p>
                </div>
                <div class="action-card" (click)="navigate('/previous-bill')">
                  <div class="card-icon-container history">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                  </div>
                  <h3>History Logs</h3>
                  <p>Review all past transactions.</p>
                </div>
                <div class="action-card" (click)="navigate('/gate-pass')">
                  <div class="card-icon-container gate">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  </div>
                  <h3>Gate Pass</h3>
                  <p>Issue vehicle movement permits.</p>
                </div>
              </div>
            </div>

            <!-- Group 2: INVENTORY & PROCUREMENT -->
            <div class="grid-section">
              <div class="section-indicator">
                <span>PROCUREMENT & STOCK</span>
                <div class="line"></div>
              </div>
              <div class="action-grid">
                <div class="action-card" (click)="navigate('/purchase-invoice')">
                  <div class="card-icon-container purchase">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </div>
                  <h3>Purchase Inv</h3>
                  <p>Log incoming inventory bills.</p>
                </div>
                <div class="action-card" (click)="navigate('/purchase-upload')">
                  <div class="card-icon-container upload">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                  </div>
                  <h3>Bill Upload</h3>
                  <p>Digitalize purchase documents.</p>
                </div>
                <div class="action-card" (click)="navigate('/proforma-invoice')">
                  <div class="card-icon-container proforma">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg>
                  </div>
                  <h3>Proforma Inv</h3>
                  <p>Issue temporary quotes.</p>
                </div>
                <div class="action-card" (click)="navigate('/branch-transfer')">
                  <div class="card-icon-container transfer">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path></svg>
                  </div>
                  <h3>Branch Transfer</h3>
                  <p>Relocate stock between outlets.</p>
                </div>
              </div>
            </div>

            <!-- Group 3: STAFF & OTHER -->
            <div class="grid-section">
              <div class="section-indicator">
                <span>HUMAN RESOURCES</span>
                <div class="line"></div>
              </div>
              <div class="action-grid">
                <div class="action-card" (click)="navigate('/pay-slip')">
                  <div class="card-icon-container payroll">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                  </div>
                  <h3>Pay Slip</h3>
                  <p>Manage staff salary vouchers.</p>
                </div>
              </div>
            </div>

            <!-- Group 4: VSI & REPORTS -->
            <div class="grid-section last">
              <div class="section-indicator">
                <span>VSI & REPORTS</span>
                <div class="line"></div>
              </div>
              <div class="action-grid">
                <div class="action-card" (click)="navigate('/vsi-invoice')">
                  <div class="card-icon-container vsi">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg>
                  </div>
                  <h3>VSI Tax Invoice</h3>
                  <p>Generate VSI billing reports.</p>
                </div>
                <div class="action-card" (click)="navigate('/vsi-list')">
                  <div class="card-icon-container history">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                  </div>
                  <h3>List Previous Bill</h3>
                  <p>View past VSI transaction records.</p>
                </div>
                <div class="action-card" (click)="navigate('/vsi-report')">
                  <div class="card-icon-container report">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
                  </div>
                  <h3>List VSI Report</h3>
                  <p>Export specialized tax reports.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</div>
`,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;600;700&display=swap');

    .page-wrapper { width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; background-color: #0f172a; font-family: 'Inter', sans-serif; overflow: hidden; }
    .split-card { width: 100%; height: 100%; background-color: white; overflow: hidden; }
    .card-inner { display: flex; width: 100%; height: 100%; }
    .visual-side { flex: 0.8; position: relative; background: url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop') center/cover no-repeat; display: flex; align-items: center; justify-content: center; padding: 60px; }
    .image-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%); }
    .visual-content { position: relative; z-index: 5; text-align: left; width: 100%; max-width: 500px; }
    
    .brand-badge { color: #38bdf8; font-size: 12px; font-weight: 700; letter-spacing: 3px; margin-bottom: 12px; text-transform: uppercase; }
    .brand-signature { font-family: 'Outfit', sans-serif; font-size: 56px; font-weight: 700; color: white; margin: 0 0 16px; line-height: 1.1; letter-spacing: -1px; }
    .brand-subtext { color: #94a3b8; font-size: 18px; font-weight: 300; margin-bottom: 32px; line-height: 1.6; }
    .status-pill { background: rgba(255,255,255,0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); color: white; padding: 8px 20px; border-radius: 100px; font-size: 13px; display: inline-flex; align-items: center; gap: 10px; font-weight: 500; }
    .dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 10px #10b981; }

    .interaction-side { flex: 1.4; background-color: #ffffff; padding: 60px 80px; display: flex; flex-direction: column; position: relative; overflow: hidden; }
    .panel-content { width: 100%; max-width: 900px; margin: 0 auto; height: 100%; display: flex; flex-direction: column; }
    .panel-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
    .user-profile { display: flex; gap: 20px; align-items: center; }
    .avatar-circle { width: 56px; height: 56px; background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%); color: white; display: flex; align-items: center; justify-content: center; border-radius: 16px; font-weight: 700; font-size: 18px; }
    .profile-info h2 { font-size: 28px; color: #0f172a; margin: 0; font-weight: 700; }
    .profile-info p { font-size: 15px; color: #64748b; margin: 4px 0 0; }
    .logout-btn { padding: 10px 20px; background: transparent; border: 1px solid #e2e8f0; border-radius: 12px; font-weight: 600; color: #64748b; cursor: pointer; display: flex; align-items: center; gap: 8px; }

    .dashboard-scroll-area { flex: 1; overflow-y: auto; padding-right: 10px; }
    .dashboard-scroll-area::-webkit-scrollbar { width: 6px; }
    .dashboard-scroll-area::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }

    .grid-section { margin-bottom: 40px; }
    .grid-section.last { margin-bottom: 20px; }
    .section-indicator { display: flex; align-items: center; gap: 15px; margin-bottom: 24px; }
    .section-indicator span { font-size: 11px; font-weight: 800; color: #94a3b8; letter-spacing: 2px; }
    .section-indicator .line { flex: 1; height: 1px; background: #f1f5f9; }

    .action-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .action-card { background: #ffffff; padding: 24px; border-radius: 20px; border: 1px solid #f1f5f9; cursor: pointer; transition: all 0.3s ease; position: relative; }
    .action-card:hover { transform: translateY(-4px); box-shadow: 0 12px 20px -5px rgba(0, 0, 0, 0.05); border-color: #3b82f6; }
    
    .card-icon-container { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; font-weight: 800; font-size: 18px; }
    .money { background: #f0fdf4; color: #16a34a; }
    .sales { background: #eff6ff; color: #2563eb; }
    .enquiry { background: #fdf4ff; color: #d946ef; }
    .history { background: #f8fafc; color: #64748b; }
    .gate { background: #fff1f2; color: #e11d48; }
    .purchase { background: #fffbeb; color: #d97706; }
    .upload { background: #f0f9ff; color: #0284c7; }
    .proforma { background: #faf5ff; color: #9333ea; }
    .transfer { background: #fdf2f7; color: #db2777; }
    .payroll { background: #f0fdfa; color: #0d9488; }
    .vsi { background: #fff7ed; color: #ea580c; }
    .report { background: #fefce8; color: #ca8a04; }

    .action-card h3 { margin: 0 0 6px; font-size: 16px; color: #0f172a; font-weight: 700; }
    .action-card p { margin: 0; font-size: 13px; color: #64748b; line-height: 1.4; }

    @media (max-width: 1200px) { .interaction-side { padding: 40px; } .visual-side { display: none; } }
    @media (max-width: 900px) { .action-grid { grid-template-columns: 1fr; } }
  `]
})
export class UserDashboardComponent {
  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
  logout() { this.router.navigate(['/login']); }
}
