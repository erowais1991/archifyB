
export interface ProcessingResult {
  originalImage: string;
  generatedImage: string;
  timestamp: number;
  error?: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface ArchitectureStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
}
