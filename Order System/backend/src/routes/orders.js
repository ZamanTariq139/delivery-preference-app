import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/auth.js';
import { validateOrder } from '../utils/validate.js';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const validationErrors = validateOrder(req.body);
    if (validationErrors) return res.status(400).json({ error: validationErrors.join(', ') });

    const { deliveryType, address, location, datetime, storeId } = req.body;

    const order = await prisma.order.create({
      data: {
        userId: req.user.userId,
        deliveryType,
        address: address || null,
        location: location || null,
        datetime: datetime ? new Date(datetime) : null,
        storeId: storeId || null
      }
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);

    if (isNaN(orderId)) return res.status(400).json({ error: 'Invalid order ID' });
    const order = await prisma.order.findUnique({
      where: { id: orderId }
    });

    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== req.user.userId) return res.status(403).json({ error: 'Forbidden' });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);

    if (isNaN(orderId)) return res.status(400).json({ error: 'Invalid order ID' });

    const order = await prisma.order.findUnique({
      where: { id: orderId }
    });

    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.userId !== req.user.userId) return res.status(403).json({ error: 'Forbidden' });

    const validationErrors = validateOrder(req.body);
    if (validationErrors) return res.status(400).json({ error: validationErrors.join(', ') });

    const { deliveryType, address, location, datetime, storeId } = req.body;

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        deliveryType,
        address: address || null,
        location: location || null,
        datetime: datetime ? new Date(datetime) : null,
        storeId: storeId || null
      }
    });

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
