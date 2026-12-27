/** Snapshot values calibrated from the generated AT and performance reports. */
export const pocEvidence = {
  functional: {
    reportDate: '23 DEC 2026',
    scenarios: 8,
    passed: 8,
    failed: 0,
    durationSeconds: 25.2,
  },
  performance: {
    reportDate: '24 Dec 2026',
    k6MixedRequests: 3602,
    k6ListP95Ms: 1.61,
    k6CreateP95Ms: 1.19,
    k6ErrorRatePercent: 0,
    lighthouseLocalScore: 82,
    lighthouseHostedScore: 89,
  },
} as const;
