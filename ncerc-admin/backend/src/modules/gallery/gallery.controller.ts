import { asyncHandler } from '../../utils/asyncHandler';
import * as service from './gallery.service';
import { ListGalleryQuery, ListPublicGalleryQuery } from './gallery.validation';

/* admin */
export const list = asyncHandler(async (req, res) => {
    const { items, pagination } = await service.listGalleries(req.query as unknown as ListGalleryQuery);
    res.json({ success: true, data: items, pagination });
});

export const getOne = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { gallery: await service.getGallery(req.params.id) } });
});

export const create = asyncHandler(async (req, res) => {
    const gallery = await service.createGallery(req.user!.id, req.body);
    res.status(201).json({ success: true, data: { gallery } });
});

export const update = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { gallery: await service.updateGallery(req.params.id, req.user!.id, req.body) } });
});

export const addImages = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { gallery: await service.addImages(req.params.id, req.user!.id, req.body.images) } });
});

export const updateStatus = asyncHandler(async (req, res) => {
    const gallery = await service.updateGalleryStatus(req.params.id, req.user!.id, req.body.status);
    res.json({ success: true, data: { gallery } });
});

export const remove = asyncHandler(async (req, res) => {
    await service.deleteGallery(req.params.id);
    res.json({ success: true, message: 'Deleted' });
});

/* public */
export const publicList = asyncHandler(async (req, res) => {
    const { items, pagination } = await service.listPublishedGalleries(req.query as unknown as ListPublicGalleryQuery);
    res.json({ success: true, data: items, pagination });
});

export const publicGetOne = asyncHandler(async (req, res) => {
    res.json({ success: true, data: { gallery: await service.getPublishedGallery(req.params.slug) } });
});