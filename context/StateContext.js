import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const Context = createContext();
export const StateContext = ({ children }) => {
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQuantities, setTotalQuantities] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [buyItem, setBuyItem] = useState([])
  const [paymentDetails, setPaymentDetails] = useState(null)
  const [singleCheckout, setSingleCheckout] = useState(false)
  const shippingFee = 250 * totalQuantities;
  const checkoutPrice = singleCheckout ? buyItem[0].price + shippingFee : totalPrice + shippingFee;

  const increaseQuantity = () => {
    setQuantity((prevQty) => prevQty + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prevQty) => {
      if (prevQty - 1 < 1) return 1;

      return prevQty - 1;
    });
  };

  const addToCart = (product, quantity) => {
    setTotalPrice(
      (prevTotalPrice) => prevTotalPrice + product.price * quantity
    );
    setTotalQuantities((prevTotalQuantities) => prevTotalQuantities + quantity);

    const checkProductInCart =
      cartItems.length >= 1
        ? cartItems.find((cartItem) => cartItem._id === product._id)
        : "";

    if (checkProductInCart) {
      const updatedCartItems = cartItems.map(
        (cartItem) =>
          cartItem._id === product._id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
      );

      setCartItems([...updatedCartItems]);
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }
    toast.success(`You added ${quantity} ${product.name} to the cart`);
  };

  const removeFromCart = ({_id, quantity, price}) => {
    const updatedCartItems = cartItems.filter(
      (item) => item._id !== _id
    );

    setCartItems(updatedCartItems);
    setTotalQuantities((prev) => prev - quantity);
    setTotalPrice((prev) => prev - price * quantity);
  };

  return (
    <Context.Provider
      value={{
        showCart,
        setShowCart,
        cartItems,
        setCartItems,
        totalPrice,
        setTotalPrice,
        totalQuantities,
        setTotalQuantities,
        quantity,
        increaseQuantity,
        decreaseQuantity,
        addToCart,
        removeFromCart,
        buyItem,
        setBuyItem,
        shippingFee,
        checkoutPrice,
        paymentDetails,
        setPaymentDetails,
        singleCheckout,
        setSingleCheckout
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
