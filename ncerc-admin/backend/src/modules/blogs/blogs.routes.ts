import { NextFunction, Request, Response, Router } from 'express';
import { authenticate } from '../../middlewares/authenticate';
import { validate } from '../../middlewares/validate';
import { hasPermission, Permission, PERMISSIONS } from '../../constants/permissions';
import { ApiError } from '../../utils/ApiError';
import { idParamSchema } from '../../utils/objectId';
import * as controller from './blogs.controller';
import {
    createBlogSchema,
    listBlogsSchema,
    updateBlogSchema,
    updateBlogStatusSchema,
} from './blogs.validation';

/** Allows the request only if the logged-in user's role has this permission. */
const requirePermission =
    (permission: Permission) => (req: Request, _res: Response, next: NextFunction) => {
        if (!req.user) return next(new ApiError(401, 'Not authenticated'));
        if (!hasPermission(req.user.role, permission)) {
            return next(new ApiError(403, 'Only super admins can manage blogs'));
        }
        next();
    };

const router = Router();

router.use(authenticate);
router.use(requirePermission(PERMISSIONS.BLOGS_MANAGE_ANY)); // every blog route: super admin only

router.get('/', validate(listBlogsSchema), controller.list);
router.get('/:id', validate({ params: idParamSchema }), controller.getOne);
router.post('/', validate(createBlogSchema), controller.create);
router.patch('/:id', validate(updateBlogSchema), controller.update);
router.patch('/:id/status', validate(updateBlogStatusSchema), controller.updateStatus);
router.delete('/:id', validate({ params: idParamSchema }), controller.remove);

export default router;