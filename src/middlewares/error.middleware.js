import { NODE_ENV } from '@/configs/env.js'

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500
    const message = err.isOperational ? err.message : 'Internal server error'

    if (NODE_ENV === 'development' && !err.isOperational) {
        console.error(err)
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(NODE_ENV === 'development' && !err.isOperational && { stack: err.stack }),
    })
}

export default errorHandler
