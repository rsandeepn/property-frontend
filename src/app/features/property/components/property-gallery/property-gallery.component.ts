import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyMedia } from '../../../../core/models/property.models';

@Component({
  selector: 'app-property-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './property-gallery.component.html',
  styleUrls: ['./property-gallery.component.scss'],
})
export class PropertyGalleryComponent implements OnChanges {
  @Input() media: PropertyMedia[] = [];

  selectedMediaUrl = '';

  ngOnChanges(): void {
    const activeImages = this.activeImages;
    this.selectedMediaUrl = activeImages.length > 0 ? activeImages[0].mediaUrl : '';
  }

  get activeImages(): PropertyMedia[] {
    return [...this.media]
      .filter((item) => item.active && item.mediaType === 'IMAGE')
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  selectImage(url: string): void {
    this.selectedMediaUrl = url;
  }
}
