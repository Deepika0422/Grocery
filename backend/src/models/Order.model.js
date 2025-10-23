import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const AddressSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    street: String,
    city: String,
    state: String,
    zipcode: String,
    country: String,
    phone: String,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [OrderItemSchema], required: true },
    amount: { type: Number, required: true },
    address: { type: AddressSchema, required: true },
    status: { type: String, enum: ['Order Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], default: 'Order Placed' },
    paymentType: { type: String, enum: ['COD', 'Online'], default: 'COD' },
    isPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);
