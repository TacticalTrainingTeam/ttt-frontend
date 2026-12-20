import { ApplicationConfig, mergeApplicationConfig, provideAppInitializer } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { ThemeService } from '@openng/optimus-ui-themes';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
    providers: [
        provideServerRendering(withRoutes(serverRoutes)),
        // The previous route's app is destroyed asynchronously; its stale Optimus listeners would mark styles as loaded for this route
        provideAppInitializer(() => ThemeService.clear()),
    ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
