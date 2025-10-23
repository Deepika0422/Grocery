import React, { useEffect } from "react";
import Logo from "../assets/images/logo.svg";
import { Link } from "react-router-dom";
import { assets } from "../assets/images/assets";
import { AppUseContext } from "../Context/AppContext";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const { user, login, logout, setShowLogin, navigate, searchQuery, setSearchQuery, getCartCount } =
    AppUseContext();

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/products");
    }
  }, [searchQuery]);

  const cartCount = getCartCount ? getCartCount() : 0;

  return (
    <nav
      className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all navbar"
      style={{ height: 60, padding: 10 }}
    >
      <Link to={"/"}>
        <img src={Logo} className="logo" />
      </Link>

      {/* Desktop Menu */}
      <div
        className="hidden sm:flex items-center gap-10"
        style={{ fontSize: 18 }}
      >
        <Link to={"/"}>Home</Link>
        <Link to={"/products"}>All Products</Link>
        <Link to={"/cart"}>Cart</Link>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            style={{ width: 350, padding: 10 }}
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
          />
          <img src={assets.search_icon} style={{ padding: 10 }} alt="search" />
        </div>

        <div className="relative cursor-pointer">
          <img
            src={assets.cart_icon}
            alt="cart"
            height={20}
            width={20}
            onClick={() => {
              navigate("/cart");
            }}
          />
          {cartCount > 0 && (
            <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
              {cartCount}
            </button>
          )}
        </div>

        {!user ? (
          <button
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-indigo-600 transition text-white rounded-full"
            style={{ padding: 5, width: 100 }}
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
        ) : (
          <div className="relative group">
            <img src={assets.profile_icon} className="w-10 opacity-80" />
            <ul
              className="hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-200 py-5 w-30 rounded-md text-sm z-40"
              style={{ width: 100 }}
            >
              <li
                className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
                style={{ padding: 10, width: 100 }}
                onClick={() => {
                  navigate("/my-orders");
                }}
              >
                My Orders
              </li>
              <li
                className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
                style={{ padding: 10, width: 100 }}
                onClick={logout}
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>

      <button
        onClick={() => (open ? setOpen(false) : setOpen(true))}
        aria-label="Menu"
        className="sm:hidden"
      >
        <img src={assets.menu_icon} />
      </button>

      {/* Mobile Menu */}
      {open && (
        <div
          className={`${
            open ? "flex" : "hidden"
          } absolute top-[70px]  w-full bg-white shadow-md flex-col items-start gap-4 px-10 text-sm md:hidden`}
          style={{ zIndex: 3, padding: 10 }}
        >
          <div
            className="link"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <Link
              to={"/"}
              onClick={() => {
                setOpen(false);
              }}
            >
              Home
            </Link>
            <Link
              to={"/products"}
              onClick={() => {
                setOpen(false);
              }}
            >
              All Products
            </Link>
            {user && (
              <Link
                to={"/my-orders"}
                onClick={() => {
                  setOpen(false);
                }}
              >
                My Orders
              </Link>
            )}
            <Link
              to={"/cart"}
              onClick={() => {
                setOpen(false);
              }}
            >
              Cart
            </Link>
          </div>
          {!user ? (
            <button
              className="cursor-pointer px-6 py-2 mt-2 bg-indigo-700 hover:bg-indigo-600 transition text-white  text-sm"
              style={{
                paddingTop: 10,
                paddingBottom: 10,
                width: 100,
                marginTop: 5,
                borderRadius: 10,
                marginBottom: 20,
              }}
              onClick={() => {
                setOpen(false);
                setShowLogin(true);
              }}
            >
              Login
            </button>
          ) : (
            <button
              className="cursor-pointer px-6 py-2 mt-2 bg-indigo-700 hover:bg-indigo-600 transition text-white  text-sm"
              style={{
                paddingTop: 10,
                paddingBottom: 10,
                width: 100,
                marginTop: 5,
                borderRadius: 10,
                marginBottom: 20,
              }}
              onClick={logout}
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
