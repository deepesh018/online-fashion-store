import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  rating: Number,
  comment: String,
}, {
  timestamps: true,
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  images: [String], // multiple image URLs
  description: String,
  category: { type: String, required: true },
  sizes: [String],
  colors: [String],
  price: { type: Number, required: true },
  countInStock: { type: Number, required: true },
  reviews: [reviewSchema],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
}, {
  timestamps: true,
});

const Product = mongoose.model('Product', productSchema);

export default Product;