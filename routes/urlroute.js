import express from 'express';
import { generateNewShprtURL } from '../handlers/url.js';

const router = express.Router();

router.post('/', generateNewShprtURL);

export const urlroute = router;