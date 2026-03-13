import { Component } from '@angular/core';
import { MessageService } from './message.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'fedration';
  constructor(private messageService: MessageService) { }

  sendMessage() {
    this.messageService.sendMessage('Hello from Host App');
  }
}
