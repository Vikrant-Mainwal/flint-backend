import express from 'express';
import { createShortUrl, deleteUrl, getAllUrls, getUrlAnalytics, redirectUrl } from '../controllers/urlController.js';

const router = express.Router();

router.post('/', createShortUrl);
router.get('/all', getAllUrls);
router.get('/analytics/:shortId', getUrlAnalytics);
router.delete('/:id', deleteUrl);


router.get('/:shortId', redirectUrl);

export default router;