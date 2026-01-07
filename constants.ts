
import { ArchitectureStyle } from './types';

export const ARCHITECTURE_STYLES: ArchitectureStyle[] = [
  {
    id: 'blueprint',
    name: 'Blueprint 2D',
    description: 'Classic technical blue or white CAD blueprint style.',
    prompt: 'Professional, highly detailed 2D architectural blueprint floor plan. Clean black lines on a white background. Include precise room labels, dimensions, door swing symbols, window indicators, and furniture silhouettes. Technical drawing style, crisp and formal.'
  },
  {
    id: 'modern-3d',
    name: 'Modern 3D Iso',
    description: 'Isometric 3D perspective with realistic materials.',
    prompt: '3D isometric cutaway architectural floor plan. Realistic materials like wooden floors, plastered walls, and glass windows. Contemporary interior design style. Soft natural lighting. Professional architectural visualization.'
  },
  {
    id: 'minimalist',
    name: 'Minimalist Scan',
    description: 'Clean, minimalist floor plan for brochures.',
    prompt: 'Minimalist architectural floor plan illustration. High contrast, clean aesthetic, simple vector-like lines. Professional real estate brochure style.'
  }
];

export const GEMINI_MODEL = 'gemini-2.5-flash-image';
