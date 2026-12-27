import { Component } from '@angular/core';
import { pocEvidence } from '../data/poc-evidence';

@Component({
  standalone: true,
  template: `<section class="page-hero">
      <div class="container">
        <div class="eyebrow light">OBSERVABILITY / 03</div>
        <h1>Execution reports</h1>
        <p>
          Execution evidence connects automated checks with readable outcomes, diagnostic artifacts
          and CI delivery.
        </p>
      </div>
    </section>
    <section class="section container">
      <div class="report-highlight">
        <div>
          <div class="eyebrow light">POC EXECUTION SNAPSHOT</div>
          <h2>
            {{ pocEvidence.functional.scenarios }} functional scenarios.<br />One Allure view.
          </h2>
          <p>
            Allure summarizes functional API, UI and DB scenarios. K6 and Lighthouse keep their
            performance evidence in separate reports.
          </p>
          <a
            class="btn btn-primary"
            href="https://hzleung.github.io/risk-ops-at/"
            target="_blank"
            rel="noreferrer"
            >Open Allure report ↗</a
          >
        </div>
        <div class="report-stats">
          <div>
            <strong>{{ pocEvidence.functional.scenarios }}</strong><span>Executed</span>
          </div>
          <div>
            <strong>{{ pocEvidence.functional.passed }}</strong><span>Passed</span>
          </div>
          <div>
            <strong>{{ pocEvidence.functional.failed }}</strong><span>Failed</span>
          </div>
          <div>
            <strong>{{ pocEvidence.functional.durationSeconds }}s</strong><span>Duration</span>
          </div>
          <div class="report-bar"><span></span></div>
          <small>100% passed in this sample run</small>
        </div>
      </div>
      <div class="section-heading compact">
        <div>
          <div class="eyebrow">REPORT DESTINATIONS</div>
          <h2>Explore the evidence.</h2>
        </div>
      </div>
      <div class="report-links">
        <a href="https://hzleung.github.io/risk-ops-at/" target="_blank" rel="noreferrer"
          ><span class="report-icon">▤</span>
          <div>
            <b>Allure main report</b><small>Scenario results, trends and execution details</small>
          </div>
          <strong>↗</strong></a
        ><a
          href="https://hzleung.github.io/risk-ops-at/failure-demo/"
          target="_blank"
          rel="noreferrer"
          ><span class="report-icon">!</span>
          <div>
            <b>Failure demonstration</b
            ><small>Example failure report and diagnostic presentation</small>
          </div>
          <strong>↗</strong></a
        ><a
          href="https://hzleung.github.io/risk-ops-at/performance/"
          target="_blank"
          rel="noreferrer"
          ><span class="report-icon">◔</span>
          <div>
            <b>Performance evidence</b
            ><small
              >K6 local mixed ({{ pocEvidence.performance.k6MixedRequests }} requests): p95
              {{ pocEvidence.performance.k6ListP95Ms }} ms list /
              {{ pocEvidence.performance.k6CreateP95Ms }} ms create;
              {{ pocEvidence.performance.k6ErrorRatePercent }}% failed. Lighthouse score:
              {{ pocEvidence.performance.lighthouseLocalScore }} local /
              {{ pocEvidence.performance.lighthouseHostedScore }} hosted (
              {{ pocEvidence.performance.reportDate }})</small
            >
          </div>
          <strong>↗</strong>
        </a>
      </div>
      <div class="section-heading compact">
        <div>
          <div class="eyebrow">REPORTING PIPELINE</div>
          <h2>From execution to evidence.</h2>
        </div>
      </div>
      <div class="pipeline">
        <div><b>01</b><strong>Run tests</strong><small>Maven Failsafe</small></div>
        <i>→</i>
        <div><b>02</b><strong>Collect results</strong><small>JUnit · Cucumber · Allure</small></div>
        <i>→</i>
        <div>
          <b>03</b><strong>Publish evidence</strong
          ><small>GitHub Pages · Jenkins template ready</small>
        </div>
        <i>→</i>
        <div><b>04</b><strong>Review insights</strong><small>Allure report</small></div>
      </div>
      <div class="note-panel">
        <b>Interpretation note</b>
        <p>
          The figures above describe the included POC sample execution only. They must not be
          interpreted as production service reliability, performance benchmarks or end-to-end
          business coverage.
        </p>
      </div>
    </section>`,
})
export class ReportsPage {
  readonly pocEvidence = pocEvidence;
}
