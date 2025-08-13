import { BASE_STATUS } from '@lib/constants';
import { ModelRejected } from '@lib/models';

interface BaseErrorProps {
  message: string;
  code?: string;
  details?: Record<string, unknown>;

  cause?: Error;
  metadata?: unknown;
}

export abstract class ExceptionBase extends Error {
  code: BaseErrorProps['code'];
  message: BaseErrorProps['message'];

  private details: BaseErrorProps['details'];
  private cause: BaseErrorProps['cause'];
  private metadata: BaseErrorProps['metadata'];

  /**
   * @param {string} message
   * @param {ObjectLiteral} [metadata={}]
   */
  constructor({ message, code, details, cause, metadata }: BaseErrorProps) {
    super(message);
    Error.captureStackTrace(this, this.constructor);

    this.code = code;
    this.details = details;
    this.cause = cause;
    this.metadata = metadata;
  }

  toBaseHttpErrorResponse(): ModelRejected {
    return {
      state: BASE_STATUS.ERROR,
      error: {
        message: this.message,
        code: this.code,
        details: this.details,
      },
    };
  }
}
