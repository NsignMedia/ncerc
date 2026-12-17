import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './blogs.service';
import { ListBlogsQuery } from './blogs.validation';

export const list = asyncHandler(async (req, res) => {
    const { items, pagination } = await service.listBlogs(req.user!, req.query as unknown as ListBlogsQuery);
    res.json({ success: true, data: items, pagination });
});

export const getOne = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { blog: await service.getBlog(req.params.id, req.user!) } });
});

export const create = asyncHandler(async (req, res) => {
    const blog = await service.createBlog(req.user!, req.body);
    res.status(201).json({ success: true, data: { blog } });
});

export const update = asyncHandler(async (req, res) => {
    const blog = await service.updateBlog(req.params.id, req.user!, req.body);
    res.json({ success: true, data: { blog } });
});

export const updateStatus = asyncHandler(async (req, res) => {
    const blog = await service.updateBlogStatus(req.params.id, req.user!, req.body.status);
    res.json({ success: true, data: { blog } });
});

export const remove = asyncHandler(async (req, res) => {
    await service.deleteBlog(req.params.id, req.user!);
    res.json({ success: true, message: 'Deleted' });
});