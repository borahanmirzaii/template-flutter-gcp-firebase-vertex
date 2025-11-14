// Error Handling Utilities
// Purpose: Centralized error handling with Cloud Logging integration
// Effect: Consistent error handling and logging across the application
// Decision: Use custom AppError class with Cloud Logging

// Note: Requires @google-cloud/logging package
// Install with: npm install @google-cloud/logging

export interface AppError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: any;
}

export class AppError extends Error {
  code?: string;
  statusCode?: number;
  details?: any;

  constructor(message: string, code?: string, statusCode?: number, details?: any) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

export async function logError(error: Error | AppError, context?: Record<string, any>) {
  try {
    // Dynamic import to avoid SSR issues
    const { Logging } = await import('@google-cloud/logging');
    
    const logging = new Logging({
      projectId: process.env.GCP_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    });

    const log = logging.log('flutty-web-errors');
    const entry = log.entry(
      {
        severity: 'ERROR',
        resource: {
          type: 'nextjs_app',
        },
      },
      {
        message: error.message,
        stack: error.stack,
        code: error instanceof AppError ? error.code : undefined,
        statusCode: error instanceof AppError ? error.statusCode : undefined,
        context,
        timestamp: new Date().toISOString(),
      }
    );
    await log.write(entry);
  } catch (logError) {
    console.error('Failed to log error:', logError);
  }
}

export function handleApiError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  
  if (error instanceof Error) {
    return new AppError(error.message, 'UNKNOWN_ERROR', 500);
  }
  
  return new AppError('An unexpected error occurred', 'UNKNOWN_ERROR', 500);
}

