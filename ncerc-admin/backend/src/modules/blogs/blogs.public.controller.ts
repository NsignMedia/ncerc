import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './blogs.public.service';
import { ListPublicBlogsQuery } from './blogs.public.validation';

export const list = asyncHandler(async (req, res) => {
    const { items, pagination } = await service.listPublishedBlogs(req.query as unknown as ListPublicBlogsQuery);
    res.json({ success: true, data: items, pagination });
});

export const getOne = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { blog: await service.getPublishedBlog(req.params.slug) } });
});