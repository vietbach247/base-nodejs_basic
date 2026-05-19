import * as itemService from '@/services/item.service.js'
import asyncHandler from '@/utils/asyncHandler.js'
import { ok, created } from '@/utils/response.js'

export const list = asyncHandler(async (req, res) => {
    ok(res, itemService.findAll())
})

export const getOne = asyncHandler(async (req, res) => {
    ok(res, itemService.findById(req.params.id))
})

export const create = asyncHandler(async (req, res) => {
    created(res, itemService.create(req.body))
})

export const update = asyncHandler(async (req, res) => {
    ok(res, itemService.update(req.params.id, req.body))
})

export const remove = asyncHandler(async (req, res) => {
    itemService.remove(req.params.id)
    ok(res, null, 'Deleted')
})
