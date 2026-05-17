import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export const useCartPage = () => {
  const { apiFetch } = useApi()
  const { items, totalCount, totalAmount, updateItemQuantity, removeItem, clearCart, checkout } = useCart()
  const { success, error } = useToast()
  
  const customerName = ref('')
  const customerContact = ref('')
  const route = useRoute()
  const router = useRouter()
  const orderProcessed = ref(false)
  const showReceipt = ref(false)
  const receiptOrderId = ref<number | null>(null)
  const receiptItems = ref<typeof items.value>([])
  const receiptCustomerName = ref('')
  const receiptCustomerContact = ref('')
  const receiptTotal = ref(0)
  const receiptDate = ref('')
  
  const formatCurrency = (value: number | string) =>
    new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(Number(value))
  
  const incrementQuantity = async (item: typeof items.value[number]) => {
    await updateItemQuantity(item.id, item.quantity + 1)
  }
  
  const decrementQuantity = async (item: typeof items.value[number]) => {
    if (item.quantity <= 1) { await removeItem(item.id); return }
    await updateItemQuantity(item.id, item.quantity - 1)
  }
  
  const clearCartHandler = async () => {
    await clearCart()
    if (import.meta.client) {
      sessionStorage.removeItem('checkout_customer_name')
      sessionStorage.removeItem('checkout_customer_contact')
    }
    success('Cart cleared')
  }

  function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
  }
  
  const downloadReceiptImage = async () => {
    if (!receiptOrderId.value) return
    const width = 1200
    const headerH = 160
    const metaH = 240
    const itemsH = receiptItems.value.length * 52 + 40
    const footerH = 120
    const height = headerH + metaH + itemsH + footerH + 80
  
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return
  
    // Background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)
  
    // Top accent bar
    ctx.fillStyle = '#8B0101'
    ctx.fillRect(0, 0, width, 8)
  
    // Store name
    ctx.fillStyle = '#8B0101'
    ctx.font = 'bold 13px monospace'
    ctx.fillText('DELGAR STORE', 80, 50)
  
    ctx.fillStyle = '#111827'
    ctx.font = 'bold 44px sans-serif'
    ctx.fillText('Order Receipt', 80, 110)
  
    // Order meta boxes
    const metaTop = headerH + 10
    const boxW = (width - 160 - 30) / 2
    const metas = [
      ['ORDER', `#${receiptOrderId.value}`],
      ['DATE', receiptDate.value],
      ['CUSTOMER', receiptCustomerName.value || 'Guest'],
      ['CONTACT', receiptCustomerContact.value || '—'],
    ]
    metas.forEach((m, i) => {
      const col = i % 2
      const row = Math.floor(i / 2)
      const bx = 80 + col * (boxW + 30)
      const by = metaTop + row * 100
      ctx.fillStyle = '#F7F5F2'
      roundRect(ctx, bx, by, boxW, 80, 12)
      ctx.fill()
      ctx.fillStyle = '#9CA3AF'
      ctx.font = '11px monospace'
      ctx.fillText(String(m[0]), bx + 16, by + 24)
      ctx.fillStyle = '#111827'
      ctx.font = 'bold 20px sans-serif'
      ctx.fillText(String(m[1] ?? ''), bx + 16, by + 58)
    })
  
    // Divider
    const itemsTop = metaTop + metaH + 10
    ctx.strokeStyle = '#E5E7EB'
    ctx.setLineDash([8, 6])
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(80, itemsTop)
    ctx.lineTo(width - 80, itemsTop)
    ctx.stroke()
    ctx.setLineDash([])
  
    // Items
    let y = itemsTop + 36
    ctx.font = '11px monospace'
    ctx.fillStyle = '#9CA3AF'
    ctx.fillText('ITEMS', 80, y - 12)
  
    receiptItems.value.forEach((item) => {
      // Qty badge
      ctx.fillStyle = '#FEE2E2'
      roundRect(ctx, 80, y - 18, 32, 26, 6)
      ctx.fill()
      ctx.fillStyle = '#8B0101'
      ctx.font = 'bold 13px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(`${item.quantity}`, 96, y)
      ctx.textAlign = 'left'
  
      ctx.fillStyle = '#374151'
      ctx.font = '19px sans-serif'
      ctx.fillText(item.name, 126, y)
      ctx.fillStyle = '#111827'
      ctx.font = 'bold 19px sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(formatCurrency(Number(item.price) * item.quantity), width - 80, y)
      ctx.textAlign = 'left'
      y += 52
    })
  
    // Total bar
    const totalY = y + 20
    ctx.fillStyle = '#8B0101'
    roundRect(ctx, 80, totalY, width - 160, 80, 16)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    ctx.font = '13px monospace'
    ctx.fillText('TOTAL PAID', 112, totalY + 30)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 34px sans-serif'
    ctx.fillText(formatCurrency(receiptTotal.value), 112, totalY + 62)
  
    // Bottom note
    ctx.fillStyle = '#9CA3AF'
    ctx.font = '14px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Thank you for choosing Delgar Frozen Products!', width / 2, totalY + 120)
  
    const link = document.createElement('a')
    link.download = `delgar-receipt-${receiptOrderId.value}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }
  
  const closeReceipt = () => {
    showReceipt.value = false
    router.push('/client/cart')
  }
  
  watchEffect(async () => {
    if (!import.meta.client || orderProcessed.value) return
    if (route.query.canceled) {
      error('Payment canceled. Your cart is still here.')
      orderProcessed.value = true
      sessionStorage.removeItem('checkout_customer_name')
      sessionStorage.removeItem('checkout_customer_contact')
      router.replace({ query: {} })
      return
    }
    if (route.query.success && route.query.session_id) {
      orderProcessed.value = true
      try {
        const body: any = { session_id: String(route.query.session_id), items: items.value }
        const storedName = sessionStorage.getItem('checkout_customer_name')
        const storedContact = sessionStorage.getItem('checkout_customer_contact')
        if (storedName) { body.customer_name = storedName; receiptCustomerName.value = storedName }
        if (storedContact) { body.customer_contact = storedContact; receiptCustomerContact.value = storedContact }
        receiptItems.value = [...items.value]
        receiptTotal.value = Number(totalAmount.value)
        receiptDate.value = new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' })
        const response: any = await apiFetch('/checkout/complete-session/', { method: 'POST', body })
        if (response?.order_id) receiptOrderId.value = Number(response.order_id)
        await clearCart()
        success('Payment successful. Thank you!')
        showReceipt.value = true
        sessionStorage.removeItem('checkout_customer_name')
        sessionStorage.removeItem('checkout_customer_contact')
      } catch (err) {
        error(typeof err === 'string' ? err : 'Checkout finalization failed.')
      } finally {
        router.replace({ query: {} })
      }
    }
  })
  
  const handleCheckout = async () => {
    try {
      sessionStorage.setItem('checkout_customer_name', customerName.value.trim())
      sessionStorage.setItem('checkout_customer_contact', customerContact.value.trim())
      const stripeUrl = await checkout({ name: customerName.value.trim(), contact: customerContact.value.trim() })
      if (stripeUrl) window.location.href = stripeUrl
    } catch (err) {
      error(typeof err === 'string' ? err : 'Checkout failed. Please try again.')
    }
  }

  return {
    items,
    totalCount,
    totalAmount,
    removeItem,
    customerName,
    customerContact,
    showReceipt,
    receiptOrderId,
    receiptItems,
    receiptCustomerName,
    receiptCustomerContact,
    receiptTotal,
    receiptDate,
    formatCurrency,
    incrementQuantity,
    decrementQuantity,
    clearCartHandler,
    downloadReceiptImage,
    closeReceipt,
    handleCheckout
  }
}
