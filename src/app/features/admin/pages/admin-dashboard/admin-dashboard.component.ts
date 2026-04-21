import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin, finalize } from 'rxjs';
import { AdminDashboardService } from '../../../../core/services/admin-dashboard.service';
import {
  AdminDashboardMetrics,
  AdminDashboardRecentActivity,
} from '../../../../core/models/admin-dashboard.models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, TitleCasePipe],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit {
  private readonly adminDashboardService = inject(AdminDashboardService);

  readonly loading = signal(false);
  readonly errorMessage = signal('');

  readonly metrics = signal<AdminDashboardMetrics | null>(null);
  readonly recentActivity = signal<AdminDashboardRecentActivity | null>(null);

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    forkJoin({
      metrics: this.adminDashboardService.getMetrics(),
      recentActivity: this.adminDashboardService.getRecentActivity(5),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ metrics, recentActivity }) => {
          this.metrics.set(metrics);
          this.recentActivity.set(recentActivity);
        },
      error: (error: any) => {
        this.errorMessage.set(error?.error?.message || 'Unable to load admin dashboard.');
      },
      });
  }
}
