import { ShoppingCart } from "lucide-react"

const CartListEmpty = () => {
    return (
        <div className='cart-sidebar-list-empty'>
            <ShoppingCart opacity={'50%'} size={70} />

            <p>Your cart is empty</p>
        </div>)
}

export default CartListEmpty