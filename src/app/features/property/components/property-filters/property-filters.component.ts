import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PropertySearchParams } from '../../../../core/models/property.models';

@Component({
  selector: 'app-property-filters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './property-filters.component.html',
  styleUrls: ['./property-filters.component.scss'],
})
export class PropertyFiltersComponent {
  private readonly fb = inject(FormBuilder);

  @Output() search = new EventEmitter<PropertySearchParams>();
  @Output() reset = new EventEmitter<void>();

  categories = ['NEW_PROJECT', 'RESALE', 'FARM_LAND'];
  statuses = ['AVAILABLE', 'UNDER_NEGOTIATION', 'SOLD'];
  verificationStages = [
    'BASIC_DETAILS_CONFIRMED',
    'LOCATION_CONFIRMED',
    'DOCUMENTS_SHARED',
    'DOCUMENTS_REVIEWED',
  ];

  filterForm = this.fb.group({
    district: [''],
    category: [''],
    propertyStatus: [''],
    verificationStage: [''],
    minPrice: [''],
    maxPrice: [''],
    minLandSize: [''],
    maxLandSize: [''],
    keyword: [''],
    sortBy: ['price'],
    sortDirection: ['asc'],
  });

  onSearch(): void {
    const value = this.filterForm.getRawValue();

    this.search.emit({
      district: value.district || undefined,
      category: value.category || undefined,
      propertyStatus: value.propertyStatus || undefined,
      verificationStage: value.verificationStage || undefined,
      minPrice: value.minPrice ? Number(value.minPrice) : null,
      maxPrice: value.maxPrice ? Number(value.maxPrice) : null,
      minLandSize: value.minLandSize ? Number(value.minLandSize) : null,
      maxLandSize: value.maxLandSize ? Number(value.maxLandSize) : null,
      keyword: value.keyword || undefined,
      sortBy: value.sortBy || 'price',
      sortDirection: (value.sortDirection as 'asc' | 'desc') || 'asc',
      page: 0,
      size: 6,
    });
  }

  onReset(): void {
    this.filterForm.reset({
      district: '',
      category: '',
      propertyStatus: '',
      verificationStage: '',
      minPrice: '',
      maxPrice: '',
      minLandSize: '',
      maxLandSize: '',
      keyword: '',
      sortBy: 'price',
      sortDirection: 'asc',
    });

    this.reset.emit();
  }
}
