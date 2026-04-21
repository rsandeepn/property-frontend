import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminPropertyService } from '../../../../core/services/admin-property.service';
import {
  PendingAdminProperty,
  PropertyReviewRequest,
  PropertyStatus,
  PropertyStatusRequest,
  PropertyVerificationRequest,
  VerificationStage,
} from '../../../../core/models/admin-property.models';

@Component({
  selector: 'app-pending-properties',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, TitleCasePipe],
  templateUrl: './pending-properties.component.html',
  styleUrls: ['./pending-properties.component.scss'],
})
export class PendingPropertiesComponent implements OnInit {
  private readonly adminPropertyService = inject(AdminPropertyService);

  loading = false;
  actionLoading = false;
  errorMessage = '';
  successMessage = '';

  properties: PendingAdminProperty[] = [];

  selectedProperty: PendingAdminProperty | null = null;
  showReviewModal = false;

  reviewForm: PropertyReviewRequest = {
    action: 'APPROVE',
    remarks: '',
  };

  verificationForm: PropertyVerificationRequest = {
    verificationStage: 'BASIC_DETAILS_CONFIRMED',
  };

  statusForm: PropertyStatusRequest = {
    propertyStatus: 'AVAILABLE',
  };

  verificationStages: VerificationStage[] = [
    'BASIC_DETAILS_CONFIRMED',
    'LOCATION_CONFIRMED',
    'DOCUMENTS_SHARED',
    'DOCUMENTS_REVIEWED',
  ];

  propertyStatuses: Exclude<PropertyStatus, 'PENDING_REVIEW'>[] = [
    'AVAILABLE',
    'UNDER_NEGOTIATION',
    'SOLD',
    'REJECTED',
  ];

  ngOnInit(): void {
    this.loadPendingProperties();
  }

  loadPendingProperties(): void {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.adminPropertyService.getPendingProperties().subscribe({
      next: (response) => {
        this.properties = response;
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
        this.errorMessage = error?.error?.message || 'Unable to load pending properties.';
      },
    });
  }

  openReviewModal(property: PendingAdminProperty, action: 'APPROVE' | 'REJECT'): void {
    this.selectedProperty = property;
    this.reviewForm = {
      action,
      remarks: '',
    };
    this.verificationForm = {
      verificationStage: property.verificationStage || 'BASIC_DETAILS_CONFIRMED',
    };
    this.statusForm = {
      propertyStatus: action === 'APPROVE' ? 'AVAILABLE' : 'REJECTED',
    };
    this.showReviewModal = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  closeReviewModal(): void {
    this.showReviewModal = false;
    this.selectedProperty = null;
    this.reviewForm = {
      action: 'APPROVE',
      remarks: '',
    };
    this.verificationForm = {
      verificationStage: 'BASIC_DETAILS_CONFIRMED',
    };
    this.statusForm = {
      propertyStatus: 'AVAILABLE',
    };
  }

  submitReviewFlow(): void {
    if (!this.selectedProperty) {
      return;
    }

    this.actionLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const propertyId = this.selectedProperty.id;

    this.adminPropertyService.reviewProperty(propertyId, this.reviewForm).subscribe({
      next: () => {
        if (this.reviewForm.action === 'REJECT') {
          this.finishSuccess('Property rejected successfully.');
          return;
        }

        this.adminPropertyService.updateVerification(propertyId, this.verificationForm).subscribe({
          next: () => {
            this.adminPropertyService.updateStatus(propertyId, this.statusForm).subscribe({
              next: () => {
                this.finishSuccess('Property reviewed and published successfully.');
              },
              error: (error: any) => this.failAction(error, 'Unable to update property status.'),
            });
          },
          error: (error: any) => this.failAction(error, 'Unable to update verification stage.'),
        });
      },
      error: (error: any) => this.failAction(error, 'Unable to submit property review.'),
    });
  }

  private finishSuccess(message: string): void {
    this.actionLoading = false;
    this.successMessage = message;
    this.closeReviewModal();
    this.loadPendingProperties();
  }

  private failAction(error: any, fallback: string): void {
    this.actionLoading = false;
    this.errorMessage = error?.error?.message || fallback;
  }
}
