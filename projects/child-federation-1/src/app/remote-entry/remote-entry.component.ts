import {
  Component,
  Injector,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';

import { MessageService } from '../message.service';

@Component({
  selector: 'app-remote-entry',
  template: `
    <h2>Remote Application</h2>
    <p>Message from Host: {{ message }}</p>
    <ng-template #hostButtonContainer></ng-template>
    <p *ngIf="buttonStatus">{{ buttonStatus }}</p>
  `,
})
export class RemoteEntryComponent implements OnInit {
  @ViewChild('hostButtonContainer', { read: ViewContainerRef, static: true })
  hostButtonContainer!: ViewContainerRef;

  message = '';
  buttonStatus = '';

  constructor(
    private injector: Injector,
    private messageService: MessageService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messageService.message$.subscribe((data) => {
      this.message = data;
    });

    const hostButtonModule = (await loadRemoteModule({
      type: 'module',
      remoteEntry: 'http://localhost:4200/remoteEntry.js',
      exposedModule: './ButtonComponent',
    })) as { ButtonComponent: any };

    const buttonRef = this.hostButtonContainer.createComponent(
      hostButtonModule.ButtonComponent,
      {
        injector: this.injector,
      }
    );

    buttonRef.setInput('label', 'Host Button rendered inside remote');
    (buttonRef.instance as { clicked: { subscribe: (cb: () => void) => void } }).clicked.subscribe(() => {
      this.buttonStatus = 'Host Button click event received in remote.';
    });
  }
}
