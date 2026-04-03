import { Request, Response, NextFunction } from 'express'

export interface CustomRequest extends Request {
  startTime?: number
}

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Error:', error)

  // Mongoose validation error
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      error: error.message,
    })
  }

  // Mongoose cast error
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
      error: error.message,
    })
  }

  // Default error response
  return res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined,
  })
}

export const requestLogger = (
  req: CustomRequest,
  res: Response,
  next: NextFunction
) => {
  req.startTime = Date.now()
  
  res.on('finish', () => {
    const duration = Date.now() - (req.startTime || Date.now())
    console.log(
      `${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`
    )
  })

  next()
}

export const notFound = (
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  })
}
