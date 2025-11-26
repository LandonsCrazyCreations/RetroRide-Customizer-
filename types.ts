export interface ProcessedImage {
  dataUrl: string; // The full base64 string for display (data:image/...)
  rawBase64: string; // The raw base64 string for API (no header)
  mimeType: string;
}

export interface GeneratedContentResult {
  imageUrl?: string;
  text?: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
