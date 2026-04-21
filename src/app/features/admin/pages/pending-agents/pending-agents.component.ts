import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { AdminAgentService } from '../../../../core/services/admin-agent.service';
import { AgentReviewRequest, PendingAgent } from '../../../../core/models/admin-agent.models';

@Component({
  selector: 'app-pending-agents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pending-agents.component.html',
  styleUrls: ['./pending-agents.component.scss'],
})
export class PendingAgentsComponent implements OnInit {
  private readonly adminAgentService = inject(AdminAgentService);

  readonly loading = signal(false);
  readonly actionLoading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly agents = signal<PendingAgent[]>([]);

  readonly selectedAgent = signal<PendingAgent | null>(null);
  readonly showReviewModal = signal(false);

  reviewForm: AgentReviewRequest = {
    action: 'APPROVE',
    remarks: '',
  };

  ngOnInit(): void {
    this.loadPendingAgents();
  }

  loadPendingAgents(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.adminAgentService
      .getPendingAgents()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.agents.set(response);
        },
        error: (error: any) => {
          this.errorMessage.set(error?.error?.message || 'Unable to load pending agents.');
        },
      });
  }

  openReviewModal(agent: PendingAgent, action: 'APPROVE' | 'REJECT'): void {
    this.selectedAgent.set(agent);
    this.reviewForm = {
      action,
      remarks: '',
    };
    this.showReviewModal.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  closeReviewModal(): void {
    this.showReviewModal.set(false);
    this.selectedAgent.set(null);
    this.reviewForm = {
      action: 'APPROVE',
      remarks: '',
    };
  }

  submitReview(): void {
    const agent = this.selectedAgent();

    if (!agent) {
      return;
    }

    this.actionLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.adminAgentService
      .reviewAgent(agent.id, this.reviewForm)
      .pipe(finalize(() => this.actionLoading.set(false)))
      .subscribe({
        next: (response) => {
          const action = this.reviewForm.action === 'APPROVE' ? 'approved' : 'rejected';
          this.successMessage.set(`Agent ${response.fullName} ${action} successfully.`);
          this.closeReviewModal();
          this.loadPendingAgents();
        },
        error: (error: any) => {
          this.errorMessage.set(error?.error?.message || 'Unable to submit review action.');
        },
      });
  }
}
