/**
 * RailBlock AI — Phase 1
 * Centralized application error class.
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number, code: string) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const createNotFoundError = (entity: string, id: string): AppError =>
  new AppError(`${entity} not found: ${id}`, 404, `${entity.toUpperCase().replace(' ', '_')}_NOT_FOUND`);

export const createDuplicateError = (entity: string, id: string): AppError =>
  new AppError(
    `${entity} with ID '${id}' already exists.`,
    409,
    `${entity.toUpperCase().replace(' ', '_')}_DUPLICATE`,
  );

export const createValidationError = (message: string): AppError =>
  new AppError(message, 422, 'VALIDATION_ERROR');

export const createRelationshipError = (message: string): AppError =>
  new AppError(message, 422, 'RELATIONSHIP_ERROR');
