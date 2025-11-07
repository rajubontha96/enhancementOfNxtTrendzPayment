import {useState} from 'react'

import './index.css'

const CheckoutPopup = ({total, itemCount, onClose}) => {
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const onPaymentChange = event => {
    setSelectedPayment(event.target.value)
  }

  const onConfirmOrder = () => {
    setOrderPlaced(true)
  }

  return (
    <div
      className="checkout-popup-overlay"
      data-testid="checkout-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-summary-heading"
    >
      <div className="checkout-popup">
        <button
          type="button"
          className="close-popup-button"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>
        {!orderPlaced ? (
          <>
            <h2 id="order-summary-heading" className="order-summary-heading">
              Order Summary
            </h2>
            <p className="order-detail">Total Items: {itemCount}</p>
            <p className="order-detail">Total Cost: Rs {total}/-</p>
            <h3 className="payment-heading">Select Payment Method</h3>
            <div className="payment-option">
              <label>
                <input
                  type="radio"
                  value="netbanking"
                  disabled
                  checked={selectedPayment === 'netbanking'}
                  onChange={onPaymentChange}
                  data-testid="netbanking"
                />
                Net Banking (Not Available)
              </label>
            </div>
            <div className="payment-option">
              <label>
                <input
                  type="radio"
                  value="cod"
                  checked={selectedPayment === 'cod'}
                  onChange={onPaymentChange}
                  data-testid="cod"
                />
                Cash on Delivery
              </label>
            </div>
            <button
              type="button"
              className="confirm-order-button"
              disabled={selectedPayment !== 'cod'}
              onClick={onConfirmOrder}
              data-testid="confirm-order"
            >
              Confirm Order
            </button>
          </>
        ) : (
          <div
            className="order-confirmation-message"
            data-testid="order-confirmation"
          >
            Your order has been placed successfully
          </div>
        )}
      </div>
    </div>
  )
}

export default CheckoutPopup
