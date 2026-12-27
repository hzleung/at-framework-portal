/** Snapshot values calibrated from the generated AT and performance reports. */
export const pocEvidence = {
  functional: {
    reportDate: '27 DEC 2026',
    scenarios: 8,
    passed: 8,
    failed: 0,
    durationSeconds: 26.3,
  },
  performance: {
    reportDate: '27 Dec 2026',
    k6MixedRequests: 3601,
    k6ListP95Ms: 2.12,
    k6CreateP95Ms: 1.86,
    k6ErrorRatePercent: 0,
    lighthouseLocalScore: 84,
    lighthouseHostedScore: 89,
  },
} as const;
