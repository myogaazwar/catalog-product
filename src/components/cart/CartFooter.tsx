import { formatterRupiah } from '../../utils/formatterRupiah';

type CartFooter = {
    totalPrice: number;
    onCheckout: () => void;
    isLoading: boolean;
};

const CartFooter = ({ totalPrice, onCheckout, isLoading }: CartFooter) => {
    return (
        <div className='cart-sidebar-footer'>
            <div className='cart-sidebar-total'>
                <span>Total:</span>
                <span>{formatterRupiah.format(totalPrice)}</span>
            </div>

            <button
                onClick={onCheckout}
                disabled={isLoading}
                className={`${isLoading ? 'cart-checkout-button-disable' : 'cart-checkout-button'} `}
            >
                {isLoading ? 'Processing...' : 'Checkout'}
            </button>
        </div>
    );
};

export default CartFooter;
