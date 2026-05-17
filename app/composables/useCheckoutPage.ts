import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import html2canvas from 'html2canvas';
import { useCart } from '~/composables/useCart';

export const useCheckoutPage = () => {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart();

  const hasItems = computed(() => items.value.length > 0);
  const shipping = 0;
  const tax = 0;

  const subtotal = computed(() => totalAmount.value);
  const total = computed(() => totalAmount.value + shipping + tax);

  const form = ref({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const showReceipt = ref(false);
  const mockOrderId = ref(Math.floor(Math.random() * 1000000));

  const itemTotal = (item: { price: number | string; quantity: number }) =>
    Number(item.price) * item.quantity;

  const formatMoney = (value: number | string) => {
    const amount = Number(value) || 0;
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const handlePlaceOrder = () => {
    // For demo purposes, simulate order placement
    // In real implementation, this would call Stripe or backend API
    clearCart();
    showReceipt.value = true;
  };

  const downloadReceipt = async () => {
    const receiptElement = document.getElementById('receipt-content');
    if (!receiptElement) return;

    try {
      const canvas = await html2canvas(receiptElement, {
        backgroundColor: '#f9fafb', // gray-50
        scale: 2, // Higher resolution
      });

      const link = document.createElement('a');
      link.download = `receipt_${mockOrderId.value}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating receipt image:', error);
      // You could show a toast notification here
    }
  };

  const goBackToCart = () => {
    router.push('/client/cart');
  };

  return {
    items,
    hasItems,
    shipping,
    tax,
    subtotal,
    total,
    form,
    showReceipt,
    mockOrderId,
    itemTotal,
    formatMoney,
    handlePlaceOrder,
    downloadReceipt,
    goBackToCart
  };
};
