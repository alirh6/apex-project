export class AppError extends Error {
  constructor (message , {
    code = 'APP_ERROR' ,
    cause,
    details = null,
    recoverable = true,
  } = {}) {
    super(message , {cause})

    this.name = new.target.name
    this.code = code
    this.details = details
    this.recoverable = recoverable
  }
}