import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

import { withCustomDesign } from './tailwind-merge-plugin';

export { cva } from 'class-variance-authority';

export const twMerge = extendTailwindMerge(withCustomDesign);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
