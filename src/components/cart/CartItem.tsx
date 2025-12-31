import { Minus, Package, Plus, Trash2 } from 'lucide-react';
import type { CartItemModel } from '../../store/cartSlice';
import { formatterRupiah } from '../../utils/formatterRupiah';

type CartItem = {
    item: CartItemModel;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;

}

const CartItem = ({ item, onIncrease, onDecrease, onRemove }: CartItem) => {
    return (
        <div className='cart-item'>
            <div className='cart-item-image'>
                <Package opacity={'50%'} />
            </div>

            <div className='cart-item-details'>
                <p className='cart-item-name'>{item.name}</p>
                <p className='cart-item-price'>{formatterRupiah.format(item.price)}</p>

                <div className='cart-item-actions'>
                    <button
                        onClick={onDecrease}
                        className='cart-item-quantity-button'
                    >
                        <Minus size={15} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                        onClick={onIncrease}
                        className='cart-item-quantity-button'
                    >
                        <Plus size={15} />
                    </button>

                    <button
                        onClick={onRemove}
                        className='cart-item-remove'
                    >
                        <Trash2 size={15} color='red' />
                    </button>
                </div>
            </div>
        </div>)
}

export default CartItem