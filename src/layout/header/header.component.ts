import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../app/core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isLoggedIn = false;
  role: string | null = null;
  displayName = '';

  ngOnInit(): void {
    this.loadAuthState();
  }

  private loadAuthState(): void {
    this.isLoggedIn = this.authService.isAuthenticated();
    this.role = this.authService.getRole();
    this.displayName = this.authService.getDisplayName() ?? '';
  }

  logout(): void {
    this.authService.logout();
    this.loadAuthState();
    this.router.navigate(['/login']);
  }
}
