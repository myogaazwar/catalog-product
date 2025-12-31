import { Package } from 'lucide-react';
import type { ProductModel } from '../../types/model.types';
import type { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { addToCart, openCartSideBar } from '../../store/cartSlice';
import { useState } from 'react';

type ProductCardsProps = {
    products: ProductModel[];
};

const ProductCards = ({ products }: ProductCardsProps) => {
    const [addToCartLoading, isAddToCartLoading] = useState('');
    const dispatch: AppDispatch = useDispatch();

    const handleAddToCart = (item: ProductModel) => {
        try {
            isAddToCartLoading(item.id);
            dispatch(addToCart(item));
        } catch (error) {
            console.error(error);
        } finally {
            setTimeout(() => {
                isAddToCartLoading('');
                dispatch(openCartSideBar());
            }, 700);
        }
    };

    return (
        <div className='cards'>
            {products.map((item) => (
                <div key={item.id} className='card'>
                    <div className='card-image'>
                        <Package size={40} opacity={'40%'} />
                    </div>

                    <div className='card-content'>
                        <p>{item.name}</p>
                        <p>Rp {item.price}</p>
                        <button
                            disabled={addToCartLoading === item.id}
                            className={`${addToCartLoading === item.id
                                ? 'button-loading-buy'
                                : 'button-add-buy'
                                }`}
                            onClick={() => handleAddToCart(item)}
                        >
                            {addToCartLoading === item.id ? 'Added...' : 'Buy'}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductCards;
