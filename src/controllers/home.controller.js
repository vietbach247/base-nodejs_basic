import asyncHandler from '@/utils/asyncHandler.js'
import { ok } from '@/utils/response.js'

export const home = asyncHandler(async (req, res) => {
    ok(res, { version: '1.0.0' }, 'NodeJS API running')
})
