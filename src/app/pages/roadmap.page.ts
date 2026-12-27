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
          <h3>AT and PT demonstration foundation</h3>
          <p>Demonstrate three functional AT areas and two performance testing options.</p>
          <ul>
            <li>BDD-driven scenario organization</li>
            <li>UI, API and database automation modules</li>
            <li>Shared configuration and test utilities</li>
            <li>Allure for AT and separate K6/Lighthouse performance evidence</li>
            <li>Jenkins pipeline template prepared; live Jenkins execution pending</li>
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
          <div class="roadmap-phase">PHASE 03 <span>PROJECT CREATION</span></div>
          <h3>Project creation CLI</h3>
          <p>
            Build a separate CLI project that creates runnable AT projects from selected framework
            capabilities.
          </p>
          <ul>
            <li>Select API, UI, DB, K6 and Lighthouse capabilities</li>
            <li>Generate the matching dependencies, configuration and examples</li>
            <li>Include Allure for AT and native performance reports</li>
            <li>Generate a Jenkins pipeline for selected capabilities</li>
          </ul>
          <span class="roadmap-state planned">PLANNED</span>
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
