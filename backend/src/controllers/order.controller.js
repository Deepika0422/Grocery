import { Order } from '../models/Order.model.js';

export const createOrder = async (req, res) => {
  try {
    const { items, amount, address, paymentType, isPaid } = req.body;
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'No items' });

    const order = await Order.create({
      user: req.user.id,
      items,
      amount,
      address,
      status: 'Order Placed',
      paymentType: paymentType || 'COD',
      isPaid: !!isPaid,
    });
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const listMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
