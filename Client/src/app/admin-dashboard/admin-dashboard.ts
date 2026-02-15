import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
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
          <div class="brand-badge">ADMINISTRATION</div>
          <h1 class="brand-signature">Sarathy Motors</h1>
          <p class="brand-subtext">Enterprise Operations & Branch Management Console.</p>
          <div class="status-pill admin">
            <span class="dot"></span> System Online
          </div>
        </div>
      </section>

      <!-- Right Interaction Panel -->
      <section class="interaction-side">
        <div class="panel-content">
          <header class="panel-header">
            <div class="user-profile">
              <div class="avatar-circle admin">AD</div>
              <div class="profile-info">
                <h2>Admin Control</h2>
                <p>Manage branch infrastructure and reports</p>
              </div>
            </div>
            <button class="logout-btn" (click)="logout()">
              <span class="logout-icon">⎋</span> Logout
            </button>
          </header>

          <div class="action-grid">
            <div class="action-card" (click)="navigate('/previous-bill')">
              <div class="card-icon-container audit">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
              </div>
              <h3>Branch Audit</h3>
              <p>Review comprehensive financial data across all outlets.</p>
              <span class="card-arrow">→</span>
            </div>
            <div class="action-card" (click)="navigate('/money-receipt')">
              <div class="card-icon-container ops">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h3>Master Ops</h3>
              <p>Configure transaction templates and series protocols.</p>
              <span class="card-arrow">→</span>
            </div>
            <div class="action-card">
              <div class="card-icon-container staff">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h3>User Security</h3>
              <p>Monitor access logs and manage staff credentials.</p>
              <span class="card-arrow">→</span>
            </div>
            <div class="action-card">
              <div class="card-icon-container analytics">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <h3>Strategic Insights</h3>
              <p>Generate performance reports and market trends.</p>
              <span class="card-arrow">→</span>
            </div>
          </div>

          <div class="recent-status">
            <div class="section-title">
              <span>GLOBAL METRICS</span>
              <div class="title-line"></div>
            </div>
            <div class="stats-row">
              <div class="stat-item">
                <span class="val">12</span>
                <span class="label">OUTLETS</span>
              </div>
              <div class="stat-separator"></div>
              <div class="stat-item">
                <span class="val warning">142</span>
                <span class="label">PENDING AUDITS</span>
              </div>
              <div class="stat-separator"></div>
              <div class="stat-item">
                <span class="val status-live">SECURE</span>
                <span class="label">NETWORK</span>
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

    .page-wrapper {
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #0f172a;
      font-family: 'Inter', sans-serif;
      overflow: hidden;
    }
    .split-card {
      width: 100%;
      height: 100%;
      background-color: white;
      overflow: hidden;
    }
    .card-inner {
      display: flex;
      width: 100%;
      height: 100%;
    }
    .visual-side {
      flex: 1;
      position: relative;
      background: url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop') center/cover no-repeat;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px;
    }
    .image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.7) 100%);
    }
    .visual-content { position: relative; z-index: 5; text-align: left; width: 100%; max-width: 500px; }
    
    .brand-badge {
      color: #94a3b8;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 3px;
      margin-bottom: 12px;
      text-transform: uppercase;
      border-left: 3px solid #f43f5e;
      padding-left: 12px;
    }
    
    .brand-signature {
      font-family: 'Outfit', sans-serif;
      font-size: 56px;
      font-weight: 700;
      color: white;
      margin: 0 0 16px;
      letter-spacing: -1px;
    }
    .brand-subtext { 
      color: #cbd5e1; 
      font-size: 18px; 
      font-weight: 300; 
      margin-bottom: 32px; 
      line-height: 1.6;
    }
    .status-pill {
      background: rgba(244, 63, 94, 0.1);
      border: 1px solid rgba(244, 63, 94, 0.2);
      color: #fb7185;
      padding: 8px 20px;
      border-radius: 100px;
      font-size: 13px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .dot {
      width: 8px;
      height: 8px;
      background: #f43f5e;
      border-radius: 50%;
      box-shadow: 0 0 10px #f43f5e;
    }

    .interaction-side {
      flex: 1.2;
      background-color: #f8fafc;
      padding: 80px;
      display: flex;
      flex-direction: column;
    }
    .panel-content {
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
    }
    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 60px;
    }
    .user-profile { display: flex; gap: 20px; align-items: center; }
    .avatar-circle.admin {
      width: 56px;
      height: 56px;
      background: #1e293b;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      font-weight: 700;
      font-size: 18px;
      box-shadow: 0 10px 15px -3px rgba(30, 41, 59, 0.2);
    }
    .profile-info h2 { font-size: 28px; color: #0f172a; margin: 0; font-weight: 700; }
    .profile-info p { font-size: 15px; color: #64748b; margin: 4px 0 0; }
    
    .logout-btn {
      padding: 10px 20px;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      font-weight: 600;
      color: #64748b;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }
    .logout-btn:hover { background: #fef2f2; color: #ef4444; border-color: #fee2e2; }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
      margin-bottom: 60px;
    }
    .action-card {
      background: #ffffff;
      padding: 32px;
      border-radius: 24px;
      border: 1px solid #e2e8f0;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
    }
    .action-card:hover { 
      transform: translateY(-8px); 
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05);
      border-color: #334155;
    }
    .card-icon-container {
      width: 48px;
      height: 48px;
      background: #f1f5f9;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
      font-size: 24px;
    }
    .card-icon-container.audit { background: #fff1f2; }
    .card-icon-container.ops { background: #f0fdf4; }
    .card-icon-container.staff { background: #eff6ff; }
    .card-icon-container.analytics { background: #faf5ff; }

    .action-card h3 { margin: 0 0 10px; font-size: 18px; color: #1e293b; font-weight: 600; }
    .action-card p { margin: 0; font-size: 14px; color: #64748b; line-height: 1.6; }
    .card-arrow {
      position: absolute;
      right: 32px;
      top: 32px;
      color: #cbd5e1;
      font-size: 20px;
    }

    .recent-status {
      padding-top: 40px;
      border-top: 1px solid #e2e8f0;
    }
    .section-title span {
      font-size: 12px;
      font-weight: 700;
      color: #94a3b8;
      letter-spacing: 2px;
    }
    .title-line { flex: 1; height: 1px; background: #e2e8f0; }

    .stats-row { display: flex; align-items: center; justify-content: space-between; margin-top: 25px; }
    .stat-item .val { font-size: 32px; font-weight: 700; color: #1e293b; font-family: 'Outfit', sans-serif; }
    .stat-item .val.warning { color: #f43f5e; }
    .stat-item .val.status-live { color: #10b981; }
    .stat-item .label { font-size: 11px; color: #94a3b8; font-weight: 600; margin-top: 4px; display: block; }
    .stat-separator { width: 1px; height: 40px; background: #e2e8f0; }

    @media (max-width: 900px) {
      .visual-side { display: none; }
      .interaction-side { flex: 1; padding: 40px; }
    }
  `]
})
export class AdminDashboardComponent {
  constructor(private router: Router) { }
  navigate(path: string) { this.router.navigate([path]); }
  logout() { this.router.navigate(['/login']); }
}
