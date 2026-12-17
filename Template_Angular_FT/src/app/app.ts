import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({ selector: 'app-root', templateUrl: './app.html', styleUrl: './app.scss', standalone: false })
export class App {
  authMode: 'login' | 'register' | null = null;
  demoUser = '';
  openAuth(mode: 'login' | 'register'): void { this.authMode = mode; }
  closeAuth(): void { this.authMode = null; }
  demoLogin(name: string): void { this.demoUser = name.trim() || 'Гість'; this.closeAuth(); }
  logout(): void { this.demoUser = ''; }
  @ViewChild('pageContent') pageContent?: ElementRef<HTMLElement>;
  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        requestAnimationFrame(() => {
          const fragment = this.router.parseUrl(this.router.url).fragment;
          const target = fragment ? document.getElementById(fragment) : null;
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else this.pageContent?.nativeElement.scrollTo(0, 0);
        });
      }
    });
  }
  get showBack(): boolean { return this.router.url !== '/'; }
  goBack(): void { void this.router.navigateByUrl('/'); }
  openMap(): void {
  this.router.navigate(['/map']);
}
}
