import { computed, watch } from 'vue';
import { useApi } from '~/composables/useApi';
import { API_ENDPOINTS } from '~/utils/api';

export interface CartItem {
  id: string | number;
  product_id: string | number;
  name: string;
  image: string;
  price: number | string;
  quantity: number;
}

const CART_STORAGE_KEY = 'client-cart-items';

export const useCart = () => {
  const { apiFetch } = useApi();
  const items = useState<CartItem[]>('cart-items', () => []);

  const loadLocalCart = () => {
    if (!import.meta.client) return;
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      items.value = stored ? (JSON.parse(stored) as CartItem[]) : [];
    } catch (error) {
      console.error('Failed to load cart items from localStorage:', error);
      items.value = [];
    }
  };

  const saveLocalCart = (value: CartItem[]) => {
    if (!import.meta.client) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save cart items to localStorage:', error);
    }
  };

  const getCartProductKey = (product: { id: string | number; price: number | string; variant?: string }) =>
    `${String(product.id)}:${String(product.price)}${product.variant ? `:${product.variant}` : ''}`;

  const checkout = async (customer: { name: string; contact: string }) => {
    if (!import.meta.client) return undefined;
    if (items.value.length === 0) {
      throw new Error('Your cart is empty. Add products before checkout.');
    }

    const name = String(customer?.name || '').trim();
    const contact = String(customer?.contact || '').trim();

    if (!name || !contact) {
      throw new Error('Name and contact number are required to proceed.');
    }

    const payload = items.value.map((item) => ({
      product_id: item.product_id,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    }));

    const session: any = await apiFetch(API_ENDPOINTS.CART.CREATE_SESSION, {
      method: 'POST',
      body: {
        items: payload,
        customer_name: name,
        customer_contact: contact,
      },
    });

    if (!session || !session.url) {
      throw new Error('Failed to create checkout session.');
    }

    return session.url as string;
  };

  const getItemByProductId = (productId: string | number) =>
    items.value.find((item) => String(item.product_id) === String(productId));

  const getItemById = (id: string | number) =>
    items.value.find((item) => String(item.id) === String(id));

  const addItem = async (
    product: { id: string | number; name: string; image: string; price: number | string; variant?: string },
    quantity: number,
  ) => {
    const qty = Math.max(1, Math.floor(quantity));
    if (qty <= 0) return;

    const cartProductId = getCartProductKey(product);
    const existing = getItemByProductId(cartProductId);
    
    if (existing) {
      existing.quantity += qty;
    } else {
      items.value.push({
        id: cartProductId,
        product_id: cartProductId,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: qty,
      });
    }
  };

  const removeItem = async (id: string | number) => {
    const item = getItemById(id) || getItemByProductId(id);
    if (!item) return;

    items.value = items.value.filter((existing) => existing !== item);
  };

  const updateItemQuantity = async (id: string | number, quantity: number) => {
    const item = getItemById(id) || getItemByProductId(id);
    if (!item) return;

    const qty = Math.max(1, Math.floor(quantity));
    item.quantity = qty;
  };

  const clearCart = async () => {
    items.value = [];
  };

  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  );

  const totalAmount = computed(() =>
    items.value.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
  );

  // Initialize cart on client side
  if (import.meta.client) {
    loadLocalCart();
  }

  // Always save to local storage when items change
  watch(
    items,
    (value) => {
      saveLocalCart(value);
    },
    { deep: true },
  );

  return {
    items,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    checkout,
    totalCount,
    totalAmount,
  };
};

