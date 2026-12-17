import { Router } from 'express';
import { validate } from '../../middlewares/validate';
import * as controller from './blogs.public.controller';
import { blogSlugSchema, listPublicBlogsSchema } from './blogs.public.validation';

const router = Router(); // no authenticate: public

router.get('/', validate(listPublicBlogsSchema), controller.list);
router.get('/:slug', validate(blogSlugSchema), controller.getOne);

export default router;