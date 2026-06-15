import { ThemeService } from './services/theme';
import { APP_INITIALIZER, ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import { UsergroupDeleteOutline, WechatOutline } from '@ant-design/icons-angular/icons';

registerLocaleData(en);

export function loadTheme(themeService:ThemeService):Function {
  return () => themeService.changeTolocalThem();
}
const icons = [UsergroupDeleteOutline, WechatOutline];

// provideRouter(routes)在配置路由
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes), provideNzI18n(en_US), provideNzIcons(icons),
    {
      provide:APP_INITIALIZER,
      useFactory:loadTheme,
      deps:[ThemeService],
      multi:true
    }
  ],
};
