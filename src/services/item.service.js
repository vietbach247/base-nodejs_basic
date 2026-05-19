import AppError from '@/utils/AppError.js'

let items = [{ id: '1', name: 'Sample item' }]
let nextId = 2

export const findAll = () => items

export const findById = (id) => {
    const item = items.find((i) => i.id === id)
    if (!item) throw new AppError('Item not found', 404)
    return item
}

export const create = ({ name }) => {
    if (!name?.trim()) throw new AppError('Name is required')
    const item = { id: String(nextId++), name: name.trim() }
    items.push(item)
    return item
}

export const update = (id, { name }) => {
    const item = findById(id)
    if (name !== undefined) {
        if (!name?.trim()) throw new AppError('Name cannot be empty')
        item.name = name.trim()
    }
    return item
}

export const remove = (id) => {
    findById(id)
    items = items.filter((i) => i.id !== id)
}
