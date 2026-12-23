import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
  selector: 'at-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: ` <header class="topbar">
      <a class="brand" routerLink="/"
        ><span class="brand-mark">AT</span
        ><span>AT <b>Framework</b><small>QUALITY ENGINEERING</small></span></a
      >
      <nav>
        <a routerLink="/" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive="active"
          >Overview</a
        ><a routerLink="/architecture" routerLinkActive="active">Architecture</a
        ><a routerLink="/capabilities" routerLinkActive="active">Capabilities</a
        ><a routerLink="/reports" routerLinkActive="active">Reports</a
        ><a routerLink="/roadmap" routerLinkActive="active">Roadmap</a>
      </nav>
      <a
        class="nav-cta"
        href="https://github.com/hzleung/risk-ops-at"
        target="_blank"
        rel="noreferrer"
        >Source code ↗</a
      >
    </header>
    <main><router-outlet /></main>
    <footer class="footer">
      <div class="container footer-inner">
        <div>
          <div class="footer-brand">AT Framework</div>
          <p>Modular automation. Observable quality.</p>
        </div>
        <div class="footer-links">
          <a routerLink="/architecture">Architecture</a
          ><a routerLink="/capabilities">Capabilities</a><a routerLink="/reports">Reports</a
          ><a href="https://github.com/hzleung/risk-ops-at" target="_blank" rel="noreferrer"
            >GitHub ↗</a
          >
        </div>
        <small>© 2026 AT Framework · Demonstration POC</small>
      </div>
    </footer>`,
})
export class AppComponent {}
