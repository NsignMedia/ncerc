import { NextFunction, Request, Response, Router } from 'express';
import { authenticate } from '../../middlewares/authenticate';
import { validate } from '../../middlewares/validate';
import { hasPermission, PERMISSIONS } from '../../constants/permissions';
import { ApiError } from '../../utils/ApiError';
import { idParamSchema } from '../../utils/objectId';
import * as controller from './gallery.controller';
import {
    addImagesSchema,
    createGallerySchema,
    listGallerySchema,
    updateGallerySchema,
    updateGalleryStatusSchema,
} from './gallery.validation';

const requireGalleryAccess = (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(new ApiError(401, 'Not authenticated'));
    if (!hasPermission(req.user.role, PERMISSIONS.GALLERY_MANAGE)) {
        return next(new ApiError(403, 'Only super admins can manage the gallery'));
    }
    next();
};

const router = Router();
router.use(authenticate);
router.use(requireGalleryAccess);

router.get('/', validate(listGallerySchema), controller.list);
router.get('/:id', validate({ params: idParamSchema }), controller.getOne);
router.post('/', validate(createGallerySchema), controller.create);
router.patch('/:id', validate(updateGallerySchema), controller.update);
router.post('/:id/images', validate(addImagesSchema), controller.addImages);
router.patch('/:id/status', validate(updateGalleryStatusSchema), controller.updateStatus);
router.delete('/:id', validate({ params: idParamSchema }), controller.remove);

export default router;