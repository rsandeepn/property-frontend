import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { PropertyService } from '../../../../core/services/property.service';
import {
  PagedResponse,
  PropertySearchParams,
  PropertySummary,
} from '../../../../core/models/property.models';
import { PropertyCardComponent } from '../../components/property-card/property-card.component';
import { PropertyFiltersComponent } from '../../components/property-filters/property-filters.component';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, PropertyCardComponent, PropertyFiltersComponent],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.scss'],
})
export class PropertyListComponent implements OnInit {
  private readonly propertyService = inject(PropertyService);

  readonly loading = signal(false);
  readonly errorMessage = signal('');

  searchParams: PropertySearchParams = {
    page: 0,
    size: 6,
    sortBy: 'price',
    sortDirection: 'asc',
  };

  readonly pageData = signal<PagedResponse<PropertySummary>>({
    content: [],
    page: 0,
    size: 6,
    totalElements: 0,
    totalPages: 0,
    first: true,
    last: true,
  });

  readonly pages = computed(() =>
    Array.from({ length: this.pageData().totalPages }, (_, index) => index),
  );

  ngOnInit(): void {
    this.loadProperties();
  }

  loadProperties(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.propertyService
      .searchProperties(this.searchParams)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.pageData.set(response);
        },
        error: (error: any) => {
          console.error('Property API error:', error);
          this.errorMessage.set(error?.error?.message || 'Unable to load properties.');
        },
      });
  }

  onSearch(params: PropertySearchParams): void {
    this.searchParams = {
      ...this.searchParams,
      ...params,
      page: 0,
    };
    this.loadProperties();
  }

  onReset(): void {
    this.searchParams = {
      page: 0,
      size: 6,
      sortBy: 'price',
      sortDirection: 'asc',
    };
    this.loadProperties();
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.pageData().totalPages) {
      return;
    }

    this.searchParams = {
      ...this.searchParams,
      page,
    };

    this.loadProperties();
  }
}
