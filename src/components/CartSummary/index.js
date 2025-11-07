import {useState} from 'react'
import CartContext from '../../context/CartContext'
import CheckoutPopup from '../CheckoutPopup'

import './index.css'

const CartSummary = () => {
  const [showPopup, setShowPopup] = useState(false)

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        let total = 0
        cartList.forEach(eachCartItem => {
          total += eachCartItem.price * eachCartItem.quantity
        })
        const itemCount = cartList.length

        const onCheckoutClick = () => {
          setShowPopup(true)
        }

        const closePopup = () => {
          setShowPopup(false)
        }

        return (
          <>
            <div className="cart-summary-container">
              <h1 className="order-total-value">
                <span className="order-total-label">Order Total:</span> Rs{' '}
                {total}/-
              </h1>
              <p className="total-items">{itemCount} Items in cart</p>
              <button
                type="button"
                className="checkout-button"
                onClick={onCheckoutClick}
                data-testid="checkout"
              >
                Checkout
              </button>
            </div>
            {showPopup && (
              <CheckoutPopup
                total={total}
                itemCount={itemCount}
                onClose={closePopup}
              />
            )}
          </>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
