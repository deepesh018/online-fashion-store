import Product from '../models/Product.js';

// @desc Fetch all products with filters and sorting
// @route GET /api/products
// @access public
export const getProducts = async (req, res) => {
  try {
    const { category, color, size, priceMin, priceMax, sort, keyword } = req.query;

    let filter = {};
    if(category) filter.category = category;
    if(color) filter.colors = color;
    if(size) filter.sizes = size;
    if(priceMin || priceMax) {
      filter.price = {};
      if(priceMin) filter.price.$gte = Number(priceMin);
      if(priceMax) filter.price.$lte = Number(priceMax);
    }
    if(keyword) {
      filter.name = { $regex: keyword, $options: 'i' };
    }

    // Sorting
    let sortBy = { createdAt: -1 }; // default newest first
    if(sort === 'price_asc') sortBy = { price: 1 };
    else if(sort === 'price_desc') sortBy = { price: -1 };

    const products = await Product.find(filter).sort(sortBy);
    res.json(products);
  } catch (error){
    res.status(500).json({message: 'Server Error'});
  }
};

// @desc Get product by ID
// @route GET /api/products/:id
// @access public
export const getProductById = async (req,res) => {
  try {
    const product = await Product.findById(req.params.id);
    if(product){
      res.json(product);
    } else {
      res.status(404).json({message: 'Product not found'});
    }
  } catch(error){
    res.status(404).json({message: 'Product not found'});
  }
};

// @desc Create product (Admin)
// @route POST /api/products
// @access private/admin
export const createProduct = async (req,res) => {
  const { name, images, description, category, sizes, colors, price, countInStock } = req.body;

  const product = new Product({
    name,
    images,
    description,
    category,
    sizes,
    colors,
    price,
    countInStock,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// @desc Update product (Admin)
// @route PUT /api/products/:id
// @access private/admin
export const updateProduct = async (req,res) => {
  const { name, images, description, category, sizes, colors, price, countInStock } = req.body;
  const product = await Product.findById(req.params.id);
  if(product){
    product.name = name || product.name;
    product.images = images || product.images;
    product.description = description || product.description;
    product.category = category || product.category;
    product.sizes = sizes || product.sizes;
    product.colors = colors || product.colors;
    product.price = price || product.price;
    product.countInStock = countInStock || product.countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({message: 'Product not found'});
  }
};

// @desc Delete product (Admin)
// @route DELETE /api/products/:id
// @access private/admin
export const deleteProduct = async (req,res) => {
  const product = await Product.findById(req.params.id);
  if(product){
    await product.remove();
    res.json({message: 'Product removed'});
  } else {
    res.status(404).json({message: 'Product not found'});
  }
};