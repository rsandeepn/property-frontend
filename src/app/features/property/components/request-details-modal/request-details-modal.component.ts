import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PublicLeadService } from '../../../../core/services/public-lead.service';
import { RevealContactResponseData } from '../../../../core/models/lead.models';

@Component({
  selector: 'app-request-details-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './request-details-modal.component.html',
  styleUrls: ['./request-details-modal.component.scss'],
})
export class RequestDetailsModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly publicLeadService = inject(PublicLeadService);

  @Input({ required: true }) propertyId!: number;
  @Input() set open(value: boolean) {
    this.isOpen.set(value);
  }

  @Output() closed = new EventEmitter<void>();

  readonly isOpen = signal(false);
  readonly currentStep = signal<1 | 2 | 3 | 4>(1);

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  private readonly otpReferenceId = signal('');
  private readonly otpVerified = signal(false);
  readonly leadCreated = signal(false);
  readonly revealContactData = signal<RevealContactResponseData | null>(null);

  requestForm = this.fb.nonNullable.group({
    buyerName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.minLength(10)]],
    otp: [''],
  });

  closeModal(): void {
    this.closed.emit();
  }

  resetState(): void {
    this.currentStep.set(1);
    this.loading.set(false);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.otpReferenceId.set('');
    this.otpVerified.set(false);
    this.leadCreated.set(false);
    this.revealContactData.set(null);
    this.requestForm.reset({
      buyerName: '',
      phone: '',
      otp: '',
    });
  }

  sendOtp(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const phone = this.requestForm.controls.phone.value;

    if (!phone) {
      this.requestForm.controls.phone.markAsTouched();
      return;
    }

    this.loading.set(true);

    this.publicLeadService.sendOtp({ phone }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.otpReferenceId.set(response.referenceId);
        this.currentStep.set(2);
        this.successMessage.set('OTP sent successfully. For current dev setup, use 123456.');
      },
      error: (error: any) => {
        this.loading.set(false);
        this.errorMessage.set(error?.error?.message || 'Failed to send OTP.');
      },
    });
  }

  verifyOtp(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const phone = this.requestForm.controls.phone.value;
    const otp = this.requestForm.controls.otp.value;

    if (!phone || !otp || !this.otpReferenceId()) {
      if (!otp) {
        this.requestForm.controls.otp.markAsTouched();
      }
      return;
    }

    this.loading.set(true);

    this.publicLeadService
      .verifyOtp({
        referenceId: this.otpReferenceId(),
        phone,
        otp,
      })
      .subscribe({
        next: (message) => {
          this.loading.set(false);
          this.otpVerified.set(true);
          this.currentStep.set(3);
          this.successMessage.set(message);
        },
        error: (error: any) => {
          this.loading.set(false);
          this.errorMessage.set(error?.error?.message || 'OTP verification failed.');
        },
      });
  }

  createLead(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const buyerName = this.requestForm.controls.buyerName.value;
    const phone = this.requestForm.controls.phone.value;

    if (!buyerName || !phone || !this.otpVerified() || !this.otpReferenceId()) {
      return;
    }

    this.loading.set(true);

    this.publicLeadService
      .createLead({
        buyerName,
        phone,
        propertyId: this.propertyId,
        otpReferenceId: this.otpReferenceId(),
      })
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.leadCreated.set(true);
          this.currentStep.set(4);
          this.successMessage.set('Lead created successfully.');
          this.revealContact();
        },
        error: (error: any) => {
          this.loading.set(false);
          this.errorMessage.set(error?.error?.message || 'Lead creation failed.');
        },
      });
  }

  private revealContact(): void {
    const phone = this.requestForm.controls.phone.value;

    if (!phone || !this.otpReferenceId()) {
      return;
    }

    this.loading.set(true);

    this.publicLeadService.revealContact(this.propertyId, this.otpReferenceId(), phone).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.revealContactData.set(response);
      },
      error: (error: any) => {
        this.loading.set(false);
        this.errorMessage.set(error?.error?.message || 'Failed to reveal contact state.');
      },
    });
  }
}
