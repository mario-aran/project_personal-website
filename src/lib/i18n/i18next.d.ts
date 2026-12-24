// note: Check types in this file by temporarily disable "skipLibCheck" in tsconfig.

import { defaultNS, resources } from '.';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)['en'];
  }
}
