import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `<section class="page-hero">
      <div class="container">
        <div class="eyebrow light">CAPABILITIES / AT + PT</div>
        <h1>Testing capabilities</h1>
        <p>
          The framework POC covers three functional testing areas and two performance testing
          options. Business workflows can combine multiple functional areas.
        </p>
      </div>
    </section>
    <section class="section container">
      <div class="capability-detail">
        <div class="cap-number violet-text">01</div>
        <div>
          <div class="eyebrow">AT / API</div>
          <h2>API Testing</h2>
          <p class="lead">
            Verify service behavior, response structures and API contracts independently or as part
            of end-to-end workflows.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Reusable API and endpoint clients</li>
                <li>Health, list, get, create and transition operations</li>
                <li>Status, response-body and JSON Schema assertions</li>
                <li>API setup and verification in cross-layer scenarios</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>OpenAPI-driven contract validation</li>
                <li>Authentication and authorization matrix</li>
                <li>Negative and boundary response coverage</li>
              </ul>
            </div>
          </div>
          <div class="tag-row">
            <span>REST Assured</span><span>JSON Schema</span><span>JUnit · Cucumber</span>
          </div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number teal-text">02</div>
        <div>
          <div class="eyebrow">AT / UI</div>
          <h2>UI Automation</h2>
          <p class="lead">
            Automate browser journeys with reusable page abstractions and failure diagnostics.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Playwright browser lifecycle management</li>
                <li>Page Object Model for dashboard and case flows</li>
                <li>Screenshot, trace and video capture on UI failure</li>
                <li>UI steps in cross-layer business scenarios</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Cross-browser and viewport coverage</li>
                <li>Visual regression and accessibility checks</li>
                <li>More resilient locator and wait strategies</li>
              </ul>
            </div>
          </div>
          <div class="tag-row"><span>Playwright</span><span>Page Object</span><span>Trace Viewer</span></div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number amber-text">03</div>
        <div>
          <div class="eyebrow">AT / DB</div>
          <h2>Database Testing</h2>
          <p class="lead">
            Validate persistence, audit behavior and transactional outcomes through direct database
            access.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>JDBC access with HikariCP connection pooling</li>
                <li>Isolated PostgreSQL 16 Testcontainers database</li>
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
              </ul>
            </div>
          </div>
          <div class="tag-row"><span>JDBC</span><span>PostgreSQL</span><span>Testcontainers</span></div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number violet-text">04</div>
        <div>
          <div class="eyebrow">PT / K6</div>
          <h2>API Load Testing</h2>
          <p class="lead">
            Measure API response times and errors under controlled load with repeatable scenarios.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Smoke and stepped-load profiles</li>
                <li>Mixed read/write workload with per-endpoint p95 gates</li>
                <li>Summary JSON and HTML performance evidence</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Stress, spike and soak profiles</li>
                <li>Runs against a dedicated SIT environment</li>
                <li>Environment-specific thresholds</li>
              </ul>
            </div>
          </div>
          <div class="tag-row"><span>k6</span><span>p95 gates</span><span>Load profiles</span></div>
        </div>
      </div>
      <div class="capability-detail">
        <div class="cap-number amber-text">05</div>
        <div>
          <div class="eyebrow">PT / LIGHTHOUSE</div>
          <h2>Web Performance</h2>
          <p class="lead">
            Track page speed and Core Web Vitals against configured performance budgets.
          </p>
          <div class="two-col">
            <div>
              <h3>POC demonstrated</h3>
              <ul>
                <li>Dashboard audits on local and hosted demo environments</li>
                <li>Lighthouse HTML and JSON reports</li>
                <li>Budgets for LCP, CLS and TBT</li>
              </ul>
            </div>
            <div>
              <h3>Extension direction</h3>
              <ul>
                <li>Additional routes and user flows</li>
                <li>Budget tuning for each target environment</li>
                <li>Accessibility and interaction coverage</li>
              </ul>
            </div>
          </div>
          <div class="tag-row"><span>Lighthouse</span><span>Core Web Vitals</span><span>Budgets</span></div>
        </div>
      </div>
      <div class="note-panel">
        <b>POC scope</b>
        <p>
          Functional scenarios use demo data and the database checks use an isolated PostgreSQL
          container. K6 ran against the local demo service; Lighthouse has local and hosted demo
          results. These results demonstrate framework mechanics, not production business coverage
          or capacity.
        </p>
      </div>
    </section>`,
})
export class CapabilitiesPage {}
