import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pocEvidence } from '../data/poc-evidence';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow light"><i></i> AUTOMATION TESTING PLATFORM</div>
          <h1>Quality engineered<br /><em>at every layer.</em></h1>
          <p class="hero-lead">
            A modular automation testing framework designed to validate business workflows, user
            interfaces, APIs and data integrity — with clear execution evidence.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" routerLink="/capabilities"
              >Explore capabilities <span>→</span></a
            ><a
              class="btn btn-ghost"
              href="https://hzleung.github.io/risk-ops-at/"
              target="_blank"
              rel="noreferrer"
              >View test reports ↗</a
            >
          </div>
          <div class="hero-meta">
            <span><b>Java 21</b> · Maven</span><span><b>BDD</b> · Cucumber</span
            ><span><b>Reports</b> · Allure</span>
          </div>
        </div>
        <div class="hero-visual">
          <div class="orbit orbit-a"></div>
          <div class="orbit orbit-b"></div>
          <div class="core"><span>AT</span><small>ENGINE</small></div>
          <div class="node node-ui"><b>UI</b><small>Playwright</small></div>
          <div class="node node-api"><b>API</b><small>REST Assured</small></div>
          <div class="node node-db"><b>DB</b><small>JDBC</small></div>
          <div class="node node-biz"><b>FLOW</b><small>Cucumber</small></div>
          <div class="visual-caption">ONE FRAMEWORK · MULTIPLE TEST LAYERS</div>
        </div>
      </div>
      <div class="hero-bottom">
        <span>ENGINEERED FOR REPEATABLE QUALITY</span><span>01 / OVERVIEW</span>
      </div>
    </section>
    <section class="section container">
      <div class="section-heading">
        <div>
          <div class="eyebrow">CORE CAPABILITIES</div>
          <h2>One framework.<br />Four testing dimensions.</h2>
        </div>
        <p>
          Consistent execution patterns and shared infrastructure make different test types easier
          to build, run and maintain.
        </p>
      </div>
      <div class="cap-grid">
        <a class="cap-card" routerLink="/capabilities"
          ><span class="cap-icon blue">⌘</span><span class="card-kicker">01 / WORKFLOW</span>
          <h3>Business Logic</h3>
          <p>Validate business rules, state transitions and end-to-end process outcomes.</p>
          <span class="card-link">Explore capability ↗</span></a
        ><a class="cap-card" routerLink="/capabilities"
          ><span class="cap-icon teal">▣</span><span class="card-kicker">02 / EXPERIENCE</span>
          <h3>UI Automation</h3>
          <p>Browser-driven validation with Page Objects and failure diagnostics.</p>
          <span class="card-link">Explore capability ↗</span></a
        ><a class="cap-card" routerLink="/capabilities"
          ><span class="cap-icon violet">⌁</span><span class="card-kicker">03 / SERVICES</span>
          <h3>API Testing</h3>
          <p>Verify endpoints, response contracts, status codes and service behavior.</p>
          <span class="card-link">Explore capability ↗</span></a
        ><a class="cap-card" routerLink="/capabilities"
          ><span class="cap-icon amber">▤</span><span class="card-kicker">04 / DATA</span>
          <h3>Database Testing</h3>
          <p>Check persistence, audit records, transactions and data consistency.</p>
          <span class="card-link">Explore capability ↗</span></a
        >
      </div>
    </section>
    <section class="architecture-band">
      <div class="container architecture-preview">
        <div>
          <div class="eyebrow light">MODULAR BY DESIGN</div>
          <h2>Clear boundaries.<br />Shared foundations.</h2>
          <p>
            Test suites orchestrate execution while specialized modules handle UI, API and database
            interactions. Common utilities keep configuration, data and reporting consistent.
          </p>
          <a class="text-link light-link" routerLink="/architecture"
            >Explore the architecture <span>→</span></a
          >
        </div>
        <div class="stack-diagram">
          <div class="stack-row orchestrator">
            <b>test-suites</b><small>BDD · JUnit · Hooks · Steps</small>
          </div>
          <div class="stack-branches">
            <div><b>test-ui</b><small>Playwright</small></div>
            <div><b>test-api</b><small>REST Assured</small></div>
            <div><b>test-db</b><small>JDBC · PostgreSQL</small></div>
          </div>
          <div class="stack-row foundation">
            <b>test-core</b><small>Config · Test Data · Utilities</small>
          </div>
          <div class="stack-output">EXECUTION &nbsp; → &nbsp; ALLURE REPORTING</div>
        </div>
      </div>
    </section>
    <section class="section container">
      <div class="section-heading">
        <div>
          <div class="eyebrow">EXECUTION EVIDENCE</div>
          <h2>Make test results<br />visible and actionable.</h2>
        </div>
        <p>
          Allure reports provide a navigable view of scenario outcomes, execution details and
          failure diagnostics.
        </p>
      </div>
      <div class="evidence">
        <div class="evidence-main">
          <div class="evidence-top">
            <span class="status-dot"></span> LATEST POC EXECUTION
            <span class="evidence-date">{{ pocEvidence.functional.reportDate }}</span>
          </div>
          <div class="metric-row">
            <div>
              <strong>{{ pocEvidence.functional.scenarios }}</strong><small>Scenarios executed</small>
            </div>
            <div>
              <strong>{{ pocEvidence.functional.passed }}</strong><small>Passed</small>
            </div>
            <div>
              <strong>{{ pocEvidence.functional.failed }}</strong><small>Failed</small>
            </div>
            <div>
              <strong>{{ pocEvidence.functional.durationSeconds }}<span>s</span></strong
              ><small>Total duration</small>
            </div>
          </div>
          <div class="progress-track"><span></span></div>
          <p class="evidence-note">
            Demo POC evidence only: fake data, isolated Testcontainers DB, local K6, and hosted
            Lighthouse. The Jenkins pipeline template has not yet run on a live Jenkins server.
          </p>
        </div>
        <div class="evidence-side">
          <span class="side-label">REPORT CENTER</span>
          <h3>Explore execution details</h3>
          <p>Open the generated Allure report or review the failure demonstration.</p>
          <a href="https://hzleung.github.io/risk-ops-at/" target="_blank" rel="noreferrer"
            >Open Allure report ↗</a
          ><a
            href="https://hzleung.github.io/risk-ops-at/failure-demo/"
            target="_blank"
            rel="noreferrer"
            >Failure demo ↗</a
          ><a
            href="https://hzleung.github.io/risk-ops-at/performance/"
            target="_blank"
            rel="noreferrer"
            >Performance evidence ↗</a
          >
        </div>
      </div>
    </section>
    <section class="section tech-section">
      <div class="container tech-inner">
        <div>
          <div class="eyebrow">TECHNOLOGY STACK</div>
          <h2>Built on proven<br />engineering tools.</h2>
        </div>
        <div class="tech-list">
          <span>Java 21</span><span>JUnit 6</span><span>Cucumber</span><span>Playwright</span
          ><span>REST Assured</span><span>HikariCP</span><span>Testcontainers</span
          ><span>Allure</span><span>k6</span><span>Lighthouse</span><span>Maven</span
          ><span>Jenkins</span>
        </div>
      </div>
    </section>
    <section class="section container roadmap-strip">
      <div>
        <div class="eyebrow">WHAT'S NEXT</div>
        <h2>Designed to evolve<br />with testing needs.</h2>
        <p>
          AT and PT POCs are in place. The next planned step is a separate project creation CLI.
        </p>
      </div>
      <div class="roadmap-items">
        <div>
          <b>01</b><span>Project creation CLI</span
          ><small>Generate projects with selected AT and PT capabilities</small>
        </div>
        <div><b>02</b><span>Functional coverage</span><small>Contracts · edge cases · data integrity</small></div>
        <div>
          <b>03</b><span>AI-assisted testing</span><small>Test design · Failure analysis</small>
        </div>
        <a routerLink="/roadmap">View full roadmap →</a>
      </div>
    </section>
  `,
})
export class OverviewPage {
  readonly pocEvidence = pocEvidence;
}
