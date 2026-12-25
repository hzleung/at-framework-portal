import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `<section class="page-hero">
      <div class="container">
        <div class="eyebrow light">SYSTEM DESIGN / 01</div>
        <h1>Architecture</h1>
        <p>
          A layered, modular structure separates test orchestration from technology-specific
          execution while retaining shared capabilities.
        </p>
      </div>
    </section>
    <section class="section container">
      <div class="architecture-full">
        <div class="layer-label">ORCHESTRATION LAYER</div>
        <div class="arch-box primary">
          <b>test-suites</b
          ><span
            >JUnit Platform Suite · Cucumber Runner · Hooks · Step Definitions · Scenario
            World</span
          >
        </div>
        <div class="down-arrow">↓</div>
        <div class="layer-label">TEST EXECUTION LAYER</div>
        <div class="arch-columns">
          <div class="arch-box">
            <b>test-ui</b
            ><span
              >Playwright Manager<br />Page Objects<br />UI Assertions<br />Screenshot / Trace /
              Video</span
            >
          </div>
          <div class="arch-box">
            <b>test-api</b
            ><span
              >API Client<br />Endpoint Clients<br />Schema Validation<br />Request / Response
              Assertions</span
            >
          </div>
          <div class="arch-box">
            <b>test-db</b
            ><span
              >DB Client<br />Connection Pool<br />SQL Operations<br />Transaction Validation</span
            >
          </div>
        </div>
        <div class="down-arrow">↓</div>
        <div class="layer-label">SHARED FOUNDATION</div>
        <div class="arch-box foundation-box">
          <b>test-core</b
          ><span
            >Environment Configuration · Test Data · Unique Keys · Attachments · Shared
            Utilities</span
          >
        </div>
        <div class="down-arrow">↓</div>
        <div class="arch-box report-box">
          <b>Execution & Reporting</b
          ><span>JUnit XML · Cucumber JSON · Allure Results · CI Artifacts</span>
        </div>
        <div class="down-arrow">↓</div>
        <div class="arch-box report-box">
          <b>performance/</b
          ><span>k6 Load & Mixed Scenarios · Lighthouse Budgets · Gates · Dashboard Reports</span>
        </div>
      </div>
      <div class="section-heading compact">
        <div>
          <div class="eyebrow">MODULE RESPONSIBILITIES</div>
          <h2>Separation that scales.</h2>
        </div>
      </div>
      <div class="detail-grid">
        <article class="detail-card">
          <h3>test-suites</h3>
          <p>
            Defines feature organization, tags, execution lifecycle, dependency injection and step
            orchestration.
          </p>
        </article>
        <article class="detail-card">
          <h3>test-ui</h3>
          <p>
            Encapsulates browser lifecycle and page interactions through reusable Page Object
            classes.
          </p>
        </article>
        <article class="detail-card">
          <h3>test-api</h3>
          <p>
            Centralizes request configuration and endpoint-level API operations and validations.
          </p>
        </article>
        <article class="detail-card">
          <h3>test-db</h3>
          <p>
            Provides pooled JDBC access and database operations for persistence and transaction
            checks.
          </p>
        </article>
        <article class="detail-card">
          <h3>test-core</h3>
          <p>
            Hosts common configuration, data helpers, unique-key generation and report attachments.
          </p>
        </article>
        <article class="detail-card">
          <h3>CI integration</h3>
          <p>
            Jenkins pipeline example runs suites and archives test outputs and Allure artifacts.
          </p>
        </article>
        <article class="detail-card">
          <h3>performance/</h3>
          <p>
            Standalone performance pillar beside the functional modules: k6 API load testing and
            Lighthouse page-performance budgets, published as gated evidence reports.
          </p>
        </article>
      </div>
      <div class="callout">
        <b>Execution model</b>
        <p>
          Cucumber scenarios run with JUnit Platform parallel execution configured to four workers.
          Shared-resource scenarios can be isolated using exclusive-resource controls and tags.
        </p>
      </div>
    </section>`,
})
export class ArchitecturePage {}
