import { Component } from '@angular/core';
@Component({
  standalone: true,
  template: `<section class="page-hero">
      <div class="container">
        <div class="eyebrow light">QUALITY DIMENSIONS / 02</div>
        <h1>Testing capabilities</h1>
        <p>
          Four complementary test dimensions share a consistent execution model, from business
          workflow validation to underlying data checks.
        </p>
      </div>
    </section>
    <section class="section container">
      <div class="capability-detail">
        <div class="cap-number">01</div>
        <div>
          <div class="eyebrow">BUSINESS WORKFLOW</div>
          <h2>Business Logic Testing</h2>
          <p class="lead">
            Validate business rules and process outcomes through readable, behavior-oriented
            scenarios.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Case creation and retrieval workflows</li>
                <li>State transition and acceptance behavior</li>
                <li>Cross-layer UI and API workflow</li>
                <li>Scenario-level assertions and polling for eventual consistency</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Rule matrices and decision-table coverage</li>
                <li>Requirements-to-scenario traceability</li>
                <li>Boundary and negative-path scenarios</li>
                <li>Business data variation and reusable fixtures</li>
              </ul>
            </div>
          </div>
          <div class="tag-row">
            <span>Cucumber</span><span>Gherkin</span><span>Awaitility</span>
          </div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number teal-text">02</div>
        <div>
          <div class="eyebrow">USER EXPERIENCE</div>
          <h2>UI Automation</h2>
          <p class="lead">
            Automate browser journeys with reusable page abstractions and diagnostic evidence.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Playwright browser lifecycle management</li>
                <li>Page Object Model structure</li>
                <li>Dashboard and case workflow validation</li>
                <li>Screenshot, trace and video capture on UI failure</li>
                <li>Lighthouse budgets and Core Web Vitals (local and production builds)</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Cross-browser and viewport coverage</li>
                <li>Visual regression testing</li>
                <li>Accessibility checks</li>
                <li>Lighthouse user-flow and interaction metrics</li>
                <li>More resilient locator and wait strategies</li>
              </ul>
            </div>
          </div>
          <div class="tag-row">
            <span>Playwright</span><span>Page Object</span><span>Trace Viewer</span>
          </div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number violet-text">03</div>
        <div>
          <div class="eyebrow">SERVICE VALIDATION</div>
          <h2>API Testing</h2>
          <p class="lead">
            Verify service behavior, response structures and API contracts independently or as part
            of end-to-end workflows.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Reusable API client and endpoint client</li>
                <li>Health, list, get, create and transition operations</li>
                <li>Status and response-body assertions</li>
                <li>JSON Schema validation</li>
                <li>k6 stepped load and mixed read/write testing with per-endpoint p95 gates</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>OpenAPI-driven contract validation</li>
                <li>Authentication and authorization matrix</li>
                <li>Negative, boundary and error response coverage</li>
                <li>k6 stress, spike and soak testing in a real SIT environment</li>
              </ul>
            </div>
          </div>
          <div class="tag-row">
            <span>REST Assured</span><span>Jackson</span><span>JSON Schema</span>
          </div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number amber-text">04</div>
        <div>
          <div class="eyebrow">DATA INTEGRITY</div>
          <h2>Database Testing</h2>
          <p class="lead">
            Validate persistence, audit behavior and transactional outcomes through direct database
            access.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>JDBC access with HikariCP connection pool</li>
                <li>PostgreSQL 16 Testcontainers demo database</li>
                <li>Insert, update and query operations</li>
                <li>Audit record and transaction validation</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Data integrity and referential checks</li>
                <li>Concurrent transaction validation</li>
                <li>Audit completeness and reconciliation</li>
                <li>SQL performance and migration testing</li>
              </ul>
            </div>
          </div>
          <div class="tag-row">
            <span>JDBC</span><span>HikariCP</span><span>Testcontainers</span><span>PostgreSQL</span>
          </div>
        </div>
      </div>
      <div class="note-panel">
        <b>POC scope clarification</b>
        <p>
          The database capability was validated against an isolated PostgreSQL container and demo
          tables. No production banking system or real business database was accessed. POC scenarios
          demonstrate framework mechanics, not production business coverage.
        </p>
      </div>
    </section>`,
})
export class CapabilitiesPage {}
