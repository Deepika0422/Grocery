import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/images/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = '₹'; // Default to Indian Rupee
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    // Load user from localStorage if available
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });
  
  const [showLogin, setShowLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState(() => {
    // Load cart from localStorage if available
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : {};
  });
  
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  //fetch cart data
  const fetchProducts = async () => {
    setProducts(dummyProducts);
  };

  //Add product to cart

  const addCart = (itemId) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);

    toast.success("Added to Cart");
  };

  //update cart item Quantity

  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("cart updated ");
  };

  //Remove product from cart

  const removeCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    toast.success("Cart item Removed");
    setCartItems(cartData);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Save user to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Persist token
  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  // Persist orders
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // API base URL
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  // User authentication functions (backend)
  const login = async (data) => {
    try {
      const mode = data?.mode === 'register' ? 'register' : 'login';
      const res = await fetch(`${API_URL}/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: data?.name, email: data?.email, password: data?.password }),
      });
      if (!res.ok) throw new Error('Auth failed');
      const json = await res.json();
      setUser({ id: json.id, name: json.name, email: json.email });
      setToken(json.token || null);
      setShowLogin(false);
      // Fetch orders after login
      fetchOrders(json.token || token);
    } catch (e) {
      toast.error('Login failed');
    }
  };

  const logout = () => {
    setUser(null);
    setCartItems({});
    setToken(null);
    navigate('/');
  };

  // Calculate cart total
  const getCartTotal = () => {
    return Object.entries(cartItems).reduce((total, [itemId, quantity]) => {
      const product = products.find((p) => p._id === itemId);
      return total + (product ? product.offerPrice * quantity : 0);
    }, 0);
  };

  // Get cart count
  const getCartCount = () => {
    return Object.values(cartItems).reduce((sum, quantity) => sum + quantity, 0);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems({});
  };

  // Build backend order items from cart
  const buildOrderItems = () => {
    return Object.entries(cartItems).map(([itemId, quantity]) => {
      const p = products.find((x) => x._id === itemId);
      return {
        productId: itemId,
        name: p?.name || itemId,
        image: p?.image?.[0],
        unitPrice: p?.offerPrice || 0,
        quantity,
      };
    });
  };

  // Fetch orders from backend
  const fetchOrders = async (tk) => {
    try {
      const authToken = tk || token;
      if (!authToken) return;
      const res = await fetch(`${API_URL}/api/orders/mine`, {
        headers: { Authorization: `Bearer ${authToken}` },
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      // Normalize to frontend shape used by MyOrders.jsx
      const normalized = data.map((o) => ({
        id: o._id,
        date: o.createdAt,
        status: o.status,
        paymentType: o.paymentType,
        items: o.items, // array already
        total: o.amount,
      }));
      setOrders(normalized);
    } catch (e) {
      // silent fail
    }
  };

  // Place order -> backend
  const placeOrder = async (orderDetails) => {
    try {
      if (!token) {
        toast.error('Please login to place order');
        setShowLogin(true);
        return null;
      }
      const items = buildOrderItems();
      const payload = {
        items,
        amount: getCartTotal(),
        address: orderDetails?.address,
        paymentType: orderDetails?.paymentType || 'COD',
        isPaid: orderDetails?.paymentType === 'Online',
      };
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to place order');
      const saved = await res.json();
      // Update local orders list (prepend)
      const newOrder = {
        id: saved._id,
        date: saved.createdAt,
        status: saved.status,
        paymentType: saved.paymentType,
        items: saved.items,
        total: saved.amount,
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      toast.success('Order placed');
      return newOrder;
    } catch (e) {
      toast.error('Order failed');
      return null;
    }
  };

  const value = {
    navigate,
    user,
    setUser,
    token,
    setToken,
    login,
    logout,
    showLogin,
    setShowLogin,
    products,
    currency,
    addCart,
    updateCartItem,
    removeCart,
    cartItems,
    searchQuery,
    setSearchQuery,
    getCartTotal,
    getCartCount,
    clearCart,
    placeOrder,
    orders,
    fetchOrders,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const AppUseContext = () => {
  return useContext(AppContext);
};
