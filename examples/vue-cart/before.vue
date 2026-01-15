<template>
  <div class="cart-container">
    <h2 class="cart__title">
      Shopping Cart ({{ itemCount }})
    </h2>

    <div v-if="items.length === 0" class="cart__empty">
      <p>Your cart is empty</p>
      <router-link to="/products" class="button">
        Continue Shopping
      </router-link>
    </div>

    <div v-else class="cart__content">
      <div class="cart__items">
        <div
          v-for="item in items"
          :key="item.id"
          class="cart-item"
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="cart-item__image"
          >

          <div class="cart-item__details">
            <h3 class="cart-item__title">{{ item.title }}</h3>
            <p class="cart-item__variant">{{ item.variant }}</p>
            <p class="cart-item__price">${{ item.price }}</p>
          </div>

          <div class="cart-item__quantity">
            <label :for="`qty-${item.id}`" class="sr-only">
              Quantity for {{ item.title }}
            </label>
            <input
              :id="`qty-${item.id}`"
              type="number"
              :value="item.quantity"
              min="1"
              :max="item.maxQuantity"
              @input="updateQuantity(item.id, $event.target.value)"
            >
          </div>

          <div class="cart-item__total">
            ${{ (item.price * item.quantity).toFixed(2) }}
          </div>

          <button
            class="cart-item__remove"
            @click="removeItem(item.id)"
            :aria-label="`Remove ${item.title} from cart`"
          >
            ×
          </button>
        </div>
      </div>

      <div class="cart__summary">
        <div class="cart__subtotal">
          <span>Subtotal:</span>
          <span>${{ subtotal }}</span>
        </div>

        <div class="cart__shipping">
          <span>Shipping:</span>
          <span v-if="shippingCost > 0">${{ shippingCost }}</span>
          <span v-else>FREE</span>
        </div>

        <div class="cart__total">
          <span>Total:</span>
          <span>${{ total }}</span>
        </div>

        <button
          class="cart__checkout-button"
          @click="handleCheckout"
          :disabled="isCheckingOut"
        >
          {{ isCheckingOut ? 'Processing...' : 'Proceed to Checkout' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex';

export default {
  name: 'CartContainer',

  computed: {
    ...mapState('cart', ['items', 'isCheckingOut']),
    ...mapGetters('cart', ['itemCount', 'subtotal', 'shippingCost', 'total'])
  },

  methods: {
    ...mapActions('cart', ['updateQuantity', 'removeItem', 'checkout']),

    handleCheckout() {
      this.checkout()
        .then(() => {
          this.$router.push('/checkout');
        })
        .catch(error => {
          alert('Checkout failed: ' + error.message);
        });
    }
  }
};
</script>

<style scoped>
.cart-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.cart__title {
  font-size: 2rem;
  margin-bottom: 2rem;
}

.cart__empty {
  text-align: center;
  padding: 4rem 0;
}

.cart__content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
  align-items: center;
}

.cart-item__image {
  width: 100px;
  height: 100px;
  object-fit: cover;
}

.cart__summary {
  background: #f9f9f9;
  padding: 2rem;
  border-radius: 8px;
  height: fit-content;
}

.cart__checkout-button {
  width: 100%;
  padding: 1rem;
  background: #000;
  color: #fff;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 1rem;
}

.cart__checkout-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .cart__content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 80px 1fr auto;
  }
}
</style>
