import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: String,
  qty: Number,
  image: String,
  price: Number,
  size: String,
  color: String,
});

const shippingAddressSchema = new mongoose.Schema({
  address: { type: String, required: true },
  city: String,
  postalCode: String,
  country: String,
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [orderItemSchema],
  shippingAddress: shippingAddressSchema,
  paymentMethod: String,
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String,
  },
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  isPaid: { type:Boolean, default: false },
  paidAt: Date,
  isDelivered: { type:Boolean, default: false },
  deliveredAt: Date,
  status: { type: String, default: 'Pending' }, // Pending, Shipped, Delivered
}, {
  timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

export default Order;