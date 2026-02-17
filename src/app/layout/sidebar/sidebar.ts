import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigateByUrl(path);
  }
}
