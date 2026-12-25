import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `<section class="page-hero">
      <div class="container">
        <div class="eyebrow light">EVOLUTION PLAN / 04</div>
        <h1>Roadmap</h1>
        <p>
          A practical evolution path from a functional automation POC toward a broader quality
          engineering capability.
        </p>
      </div>
    </section>
    <section class="section container">
      <div class="roadmap-intro">
        <div class="eyebrow">EVOLUTION PRINCIPLES</div>
        <h2>Extend capability<br />without losing simplicity.</h2>
        <p>
          Prioritize reusable foundations, measurable value and incremental adoption. The items
          below are planned directions, not claims of current implementation.
        </p>
      </div>
      <div class="roadmap-timeline">
        <article class="roadmap-card current">
          <div class="roadmap-phase">BASELINE <span>POC FOUNDATION</span></div>
          <h3>Functional automation foundation</h3>
          <p>Establish consistent test execution and reporting across four test dimensions.</p>
          <ul>
            <li>BDD-driven scenario organization</li>
            <li>UI, API and database automation modules</li>
            <li>Shared configuration and test utilities</li>
            <li>Allure reporting and Jenkins pipeline example</li>
          </ul>
          <span class="roadmap-state">CURRENT POC</span>
        </article>
        <article class="roadmap-card">
          <div class="roadmap-phase">PHASE 02 <span>QUALITY DEPTH</span></div>
          <h3>Functional coverage & reliability</h3>
          <p>Increase coverage depth and improve long-term maintainability.</p>
          <ul>
            <li>Business rule matrix and traceability</li>
            <li>UI cross-browser and visual regression</li>
            <li>API OpenAPI contract and negative-path testing</li>
            <li>Database concurrency and reconciliation checks</li>
          </ul>
          <span class="roadmap-state planned">PLANNED</span>
        </article>
        <article class="roadmap-card">
          <div class="roadmap-phase">PHASE 03 <span>NON-FUNCTIONAL</span></div>
          <h3>Performance testing</h3>
          <p>
            Measurable non-functional quality signals with automated gates and published evidence.
          </p>
          <ul>
            <li>k6 stepped load and mixed read/write scenarios</li>
            <li>Lighthouse budgets for local and production builds</li>
            <li>Per-endpoint p95 gates and time-series dashboard reports</li>
            <li>Stress, spike and soak tests pending a real SIT environment</li>
          </ul>
          <span class="roadmap-state">POC DONE</span>
        </article>
        <article class="roadmap-card">
          <div class="roadmap-phase">PHASE 04 <span>INTELLIGENCE</span></div>
          <h3>AI-assisted quality engineering</h3>
          <p>
            Apply AI to accelerate test design and analysis while keeping execution deterministic
            and reviewable.
          </p>
          <ul>
            <li>OWASP ZAP security scanning (planned)</li>
            <li>Requirement-to-test scenario suggestions</li>
            <li>Test data and edge-case recommendations</li>
            <li>Failure clustering and diagnostic summaries</li>
            <li>Human-reviewed automation change proposals</li>
          </ul>
          <span class="roadmap-state planned">FUTURE</span>
        </article>
      </div>
      <div class="callout">
        <b>Delivery principle</b>
        <p>
          Enhancements should be introduced based on actual project priorities, environment
          readiness and measurable return — rather than expanding the framework for technology
          demonstration alone.
        </p>
      </div>
    </section>`,
})
export class RoadmapPage {}
