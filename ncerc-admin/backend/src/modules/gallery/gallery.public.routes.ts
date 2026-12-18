import { Router } from 'express';
import { validate } from '../../middlewares/validate';
import * as controller from './gallery.controller';
import { gallerySlugSchema, listPublicGallerySchema } from './gallery.validation';

const router = Router();

router.get('/', validate(listPublicGallerySchema), controller.publicList);
router.get('/:slug', validate(gallerySlugSchema), controller.publicGetOne);

export default router;