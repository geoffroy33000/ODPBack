import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-admin',
  imports: [
    RouterLink,
    RouterOutlet,
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent {

}
