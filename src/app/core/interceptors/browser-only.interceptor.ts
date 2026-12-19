import { isPlatformServer } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { PLATFORM_ID, inject } from '@angular/core';
import { EMPTY } from 'rxjs';

/** Prerendered pages are static, so live data is only requested in the browser */
export const browserOnlyInterceptor: HttpInterceptorFn = (req, next) => (isPlatformServer(inject(PLATFORM_ID)) ? EMPTY : next(req));
