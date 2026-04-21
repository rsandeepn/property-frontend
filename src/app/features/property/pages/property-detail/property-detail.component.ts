import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { PropertyService } from '../../../../core/services/property.service';
import { PropertyDetail } from '../../../../core/models/property.models';
import { PropertyGalleryComponent } from '../../components/property-gallery/property-gallery.component';
import { RequestDetailsModalComponent } from '../../components/request-details-modal/request-details-modal.component';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe,
    TitleCasePipe,
    PropertyGalleryComponent,
    RequestDetailsModalComponent,
  ],
  templateUrl: './property-detail.component.html',
  styleUrls: ['./property-detail.component.scss'],
})
export class PropertyDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly propertyService = inject(PropertyService);

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly property = signal<PropertyDetail | null>(null);
  showRequestModal = false;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (!slug) {
      this.errorMessage.set('Invalid property URL.');
      return;
    }

    this.loadProperty(slug);
  }

  openRequestModal(): void {
    this.showRequestModal = true;
  }

  closeRequestModal(): void {
    this.showRequestModal = false;
  }

  private loadProperty(slug: string): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.propertyService
      .getPropertyBySlug(slug)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.property.set(response);
        },
        error: (error: any) => {
          this.errorMessage.set(error?.error?.message || 'Unable to load property details.');
        },
      });
  }
}
