import { Routes } from '@angular/router';
import { OverviewPage } from './pages/overview.page';
import { ArchitecturePage } from './pages/architecture.page';
import { CapabilitiesPage } from './pages/capabilities.page';
import { ReportsPage } from './pages/reports.page';
import { RoadmapPage } from './pages/roadmap.page';
export const routes: Routes = [
  { path: '', component: OverviewPage, title: 'Overview | AT Framework' },
  { path: 'architecture', component: ArchitecturePage, title: 'Architecture | AT Framework' },
  {
    path: 'capabilities',
    component: CapabilitiesPage,
    title: 'Testing Capabilities | AT Framework',
  },
  { path: 'reports', component: ReportsPage, title: 'Execution Reports | AT Framework' },
  { path: 'roadmap', component: RoadmapPage, title: 'Roadmap | AT Framework' },
  { path: '**', redirectTo: '' },
];
