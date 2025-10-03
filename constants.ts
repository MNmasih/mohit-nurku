
import { AspectRatio } from './types';

interface AspectRatioOption {
  value: AspectRatio;
  label: string;
}

export const ASPECT_RATIO_OPTIONS: AspectRatioOption[] = [
  { value: '1:1', label: 'Square' },
  { value: '16:9', label: 'Landscape' },
  { value: '9:16', label: 'Portrait' },
  { value: '4:3', label: 'Standard' },
  { value: '3:4', label: 'Tall' },
];
