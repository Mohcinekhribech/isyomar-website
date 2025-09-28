import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavigationComponent } from './components/navigation/navigation.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsAppButtonComponent } from './components/whatsapp-button/whatsapp-button.component';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavigationComponent, FooterComponent, WhatsAppButtonComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'ISYOMAR - Premier distributeur de silice au Maroc';

  constructor(private scrollService: ScrollService) {}

  ngOnInit() {
    // The scroll service will automatically handle scroll to top on navigation
  }
}
