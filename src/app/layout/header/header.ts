import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { LoginLogoutService } from '../../services/login-logout';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  isConnected = signal(!!localStorage.getItem('token'));
  router = inject(Router);
  logService = inject(LoginLogoutService);
  constructor() {
    this.logService.getSubject().subscribe((v) => this.isConnected.set(v));
  }
  login() {
    this.router.navigateByUrl('/connexion');
  }
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.logService.isConnected(false);
    this.router.navigateByUrl('/');
  }
}
