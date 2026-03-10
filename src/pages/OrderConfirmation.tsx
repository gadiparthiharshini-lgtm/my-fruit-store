import React from 'react';
import { Link } from 'react-router-dom';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const orderNumber = Math.floor(Math.random() * 1000000);
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <div className="order-confirmation">
      <div className="container">
        <div className="confirmation-content">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          
          <h1>Order Confirmed!</h1>
          
          <div className="order-details">
            <p className="order-number">
              Order Number: <strong>#{orderNumber.toString().padStart(6, '0')}</strong>
            </p>
            
            <p className="confirmation-message">
              Thank you for your purchase! We've received your order and will begin processing it right away.
            </p>
            
            <div className="delivery-info">
              <h3>Estimated Delivery</h3>
              <p className="delivery-date">
                {estimatedDelivery.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <p className="delivery-note">
                You'll receive a shipping confirmation email once your order has been dispatched.
              </p>
            </div>
          </div>

          <div className="next-steps">
            <h3>What's Next?</h3>
            <div className="steps-grid">
              <div className="step-item">
                <div className="step-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <h4>Order Confirmation</h4>
                <p>We've sent a confirmation email with your order details.</p>
              </div>
              
              <div className="step-item">
                <div className="step-icon">
                  <i className="fas fa-box"></i>
                </div>
                <h4>Order Processing</h4>
                <p>Your order is being prepared for shipment.</p>
              </div>
              
              <div className="step-item">
                <div className="step-icon">
                  <i className="fas fa-truck"></i>
                </div>
                <h4>Shipping</h4>
                <p>You'll receive tracking information once shipped.</p>
              </div>
              
              <div className="step-item">
                <div className="step-icon">
                  <i className="fas fa-home"></i>
                </div>
                <h4>Delivery</h4>
                <p>Your package will arrive at your doorstep.</p>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <Link to="/products" className="btn btn-primary">
              <i className="fas fa-shopping-bag"></i>
              Continue Shopping
            </Link>
            <Link to="/profile" className="btn btn-outline">
              <i className="fas fa-user"></i>
              View Order History
            </Link>
          </div>

          <div className="customer-support">
            <h3>Need Help?</h3>
            <p>If you have any questions about your order, our customer support team is here to help.</p>
            <div className="support-info">
              <div className="support-item">
                <i className="fas fa-envelope"></i>
                <span>support@shophub.com</span>
              </div>
              <div className="support-item">
                <i className="fas fa-phone"></i>
                <span>1-800-SHOP-HUB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
