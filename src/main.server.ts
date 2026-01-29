import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';

export default async function bootstrap(context?: any) {
  return bootstrapApplication(App, context);
}