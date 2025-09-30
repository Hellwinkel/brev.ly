export class HttpError extends Error {
  statusCode: number
  sentParams: object | null

  constructor(message: string, statusCode?: number, sentParams?: object) {
    super(message)
    this.statusCode = statusCode ?? 400
    this.sentParams = sentParams ?? null
  }
}
