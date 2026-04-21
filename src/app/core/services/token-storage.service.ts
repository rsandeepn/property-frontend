import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { STORAGE_KEYS } from '../constants/storage.constants';
import { LoginResponseData } from '../models/auth.models';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  private platformId = inject(PLATFORM_ID);

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  saveAuth(data: LoginResponseData): void {
    if (!this.isBrowser()) {
      return;
    }

    const authData = data as LoginResponseData & {
      token?: string;
      jwt?: string;
      jwtToken?: string;
      name?: string;
    };
    const accessToken = data.accessToken || authData.token || authData.jwt || authData.jwtToken;
    const tokenType = data.tokenType || 'Bearer';
    const role = data.role?.replace(/^ROLE_/, '') || '';

    if (!accessToken) {
      return;
    }

    localStorage.setItem(STORAGE_KEYS.accessToken, accessToken);
    localStorage.setItem(STORAGE_KEYS.tokenType, tokenType);
    localStorage.setItem(STORAGE_KEYS.role, role);
    localStorage.setItem(STORAGE_KEYS.userId, String(data.userId));
    localStorage.setItem(STORAGE_KEYS.displayName, data.displayName || authData.name || 'User');
  }

  getAccessToken(): string | null {
    if (!this.isBrowser()) {
      return null;
    }
    const token = localStorage.getItem(STORAGE_KEYS.accessToken);
    return token && token !== 'undefined' && token !== 'null' ? token : null;
  }

  getTokenType(): string | null {
    if (!this.isBrowser()) {
      return null;
    }
    const tokenType = localStorage.getItem(STORAGE_KEYS.tokenType);
    return tokenType && tokenType !== 'undefined' && tokenType !== 'null' ? tokenType : null;
  }

  getRole(): string | null {
    if (!this.isBrowser()) {
      return null;
    }
    const role = localStorage.getItem(STORAGE_KEYS.role);
    return role && role !== 'undefined' && role !== 'null' ? role : null;
  }

  getUserId(): number | null {
    if (!this.isBrowser()) {
      return null;
    }

    const value = localStorage.getItem(STORAGE_KEYS.userId);
    return value ? Number(value) : null;
  }

  getDisplayName(): string | null {
    if (!this.isBrowser()) {
      return null;
    }
    return localStorage.getItem(STORAGE_KEYS.displayName);
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  clear(): void {
    if (!this.isBrowser()) {
      return;
    }

    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  }
}
