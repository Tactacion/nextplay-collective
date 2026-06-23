import { Router } from 'express';
import authRouter from './auth';
import formsRouter from './forms';
import athletesRouter from './athletes';
import brandsRouter from './brands';
import matchesRouter from './matches';
import searchRouter from './search';
import campaignsRouter from './campaigns';
import dashboardRouter from './dashboard';

const router = Router();

router.use('/auth', authRouter);
router.use('/forms', formsRouter);
router.use('/athletes', athletesRouter);
router.use('/brands', brandsRouter);
router.use('/matches', matchesRouter);
router.use('/search', searchRouter);
router.use('/campaigns', campaignsRouter);
router.use('/dashboard', dashboardRouter);

export default router;
