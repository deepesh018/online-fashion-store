import Order from '../models/Order.js';

// @desc Create order
// @route POST /api/orders
// @access private
export const addOrder = async (req,res) => {
  const {
    orderItems, shippingAddress, paymentMethod, taxPrice, shippingPrice, totalPrice
  } = req.body;

  if(orderItems && orderItems.length === 0){
    res.status(400).json({message: 'No order items'});
  }

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};

// @desc Get order by ID
// @route GET /api/orders/:id
// @access private (only order owner or admin)
export const getOrderById = async (req,res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if(order){
    if(order.user._id.toString() === req.user._id.toString() || req.user.isAdmin){
      res.json(order);
    } else {
      res.status(401).json({message: 'Not authorized'});
    }
  } else {
    res.status(404).json({message: 'Order not found'});
  }
};

// @desc Update order status (Admin)
// @route PUT /api/orders/:id/status
// @access private/admin
export const updateOrderStatus = async (req,res) => {
  const order = await Order.findById(req.params.id);
  if(order){
    order.status = req.body.status || order.status;
    if(order.status === 'Delivered'){
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }
    await order.save();
    res.json(order);
  } else {
    res.status(404).json({message: 'Order not found'});
  }
};