import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import {
  clearCart,
  closeCartSidebar,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '../../store/cartSlice';
import CartListEmpty from './CartListEmpty';
import CartItem from './CartItem';
import { Check, X } from 'lucide-react';
import CartFooter from './CartFooter';
import { useState } from 'react';

const CartSidebar = () => {
  const dispatch: AppDispatch = useDispatch();
  const isOpenCart = useSelector((state: RootState) => state.cart.isOpen);
  const itemsInCart = useSelector((state: RootState) => state.cart.items);

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalPrice = itemsInCart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (!isOpenCart) return null;

  const handleCheckout = async () => {
    if (isCheckingOut) return;

    try {
      setIsCheckingOut(true);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      dispatch(clearCart());
      setIsSuccess(true);
    } catch (error) {
      console.error('Checkout failed:', error);
    } finally {
      setIsCheckingOut(false);
    }
  };


  if (isSuccess) {
    return (
      <div className='cart-sidebar-overlay'>
        <aside>
          <div className='cart-checkout-success'>
            <Check color='green' size={80} />
            <div>
              <h3>Order Successful!</h3>
              <p>Thank you for your purchase. Your order has been processed.</p>
            </div>

            <button onClick={() => {
              setIsSuccess(false);
              dispatch(closeCartSidebar());
            }}>Continue Shopping</button>
          </div>
        </aside>
      </div>
    )

  }

  return (
    <div className='cart-sidebar-overlay'>
      <aside>
        <div className='cart-sidebar-header'>
          <h2>Your Cart</h2>

          <div
            className='cart-sidebar-close'
            onClick={() => dispatch(closeCartSidebar())}
          >
            <X />
          </div>
        </div>

        <div className='cart-sidebar-list'>
          {itemsInCart.length === 0 ? (
            <CartListEmpty />
          ) : (
            itemsInCart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={() => dispatch(increaseQuantity(item.id))}
                onDecrease={() => dispatch(decreaseQuantity(item.id))}
                onRemove={() => dispatch(removeFromCart(item.id))}
              />
            ))
          )}
        </div>

        {itemsInCart.length > 0 && (
          <CartFooter
            totalPrice={totalPrice}
            onCheckout={handleCheckout}
            isLoading={isCheckingOut}
          />
        )}


      </aside>
    </div>
  );
};

export default CartSidebar;
