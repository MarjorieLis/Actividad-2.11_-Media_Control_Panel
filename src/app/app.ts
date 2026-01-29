import { Component } from '@angular/core';
import { MediaControlPanel } from './media-control-panel/media-control-panel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MediaControlPanel],
  template: `
    <div class="app-container">
      <app-media-control-panel></app-media-control-panel>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: 
        radial-gradient(900px 600px at 15% 10%, rgba(99,102,241,.05), transparent 60%),
        radial-gradient(900px 600px at 85% 25%, rgba(22,163,74,.05), transparent 60%),
        linear-gradient(180deg, #F8FAFF, #F4F6FB);
      padding: 1rem;
    }
  `]
})
export class App {}  // ← ¡IMPORTANTE: debe exportarse como "App"!