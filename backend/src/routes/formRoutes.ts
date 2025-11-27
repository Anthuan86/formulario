import { Router } from 'express';
import { createForm, getForms, getFormById, deleteForm } from '../controllers/formController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/', createForm);
router.get('/', getForms);
router.get('/:id', getFormById);
router.delete('/:id', deleteForm);

export default router;
