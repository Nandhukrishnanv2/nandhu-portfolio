import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  menuOpen = false;
  scrolled = false;
  activeSection = 'home';

  toggleMenu(): void { this.menuOpen = !this.menuOpen; }

  closeMenu(): void { this.menuOpen = false; }

  navigate(section: string): void {
    this.activeSection = section;
    this.closeMenu();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 24;
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
    for (const id of [...sections].reverse()) {
      const element = document.getElementById(id);
      if (element && element.getBoundingClientRect().top <= 150) {
        this.activeSection = id;
        break;
      }
    }
  }
}
