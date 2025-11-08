import express from 'express';

const router = express.Router();

router.get('/suggest-time', (req, res) => {
  const now = new Date();
  const suggestedTime = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  
  res.json({ suggested: suggestedTime.toISOString() });
});

export default router;
