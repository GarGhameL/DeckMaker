import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-brand">
        <span class="brand-text">Deck<span class="brand-accent">Maker</span></span>
      </div>
      <div class="navbar-links">
        <a routerLink="/home" routerLinkActive="active" class="nav-link">Inicio</a>
        <a routerLink="/buscador" routerLinkActive="active" class="nav-link">Buscador</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    }

    .brand-text {
      font-size: 1.5rem;
      font-weight: 800;
      color: #f8fafc;
      letter-spacing: -0.025em;
    }

    .brand-accent {
      color: #38bdf8;
      text-shadow: 0 0 20px rgba(56, 189, 248, 0.5);
    }

    .navbar-links {
      display: flex;
      gap: 2rem;
    }

    .nav-link {
      color: #94a3b8;
      text-decoration: none;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s ease;
      position: relative;
      padding: 0.5rem 0;
    }

    .nav-link:hover {
      color: #f8fafc;
    }

    .nav-link.active {
      color: #38bdf8;
    }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, #38bdf8, #818cf8);
      border-radius: 2px;
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
    }
  `]
})
export class NavbarComponent { }
