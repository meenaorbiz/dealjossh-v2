export const DEAL_TYPES = {
    DISCOUNT: {
      id: 'discount',
      label: 'Percentage Off',
      icon: '🏷️',
      fields: [{ name: 'percentage', label: 'Discount %', type: 'number', placeholder: 'e.g. 20' }]
    },
    BOGO: {
      id: 'bogo',
      label: 'BOGO (Buy X Get Y)',
      icon: '🛍️',
      fields: [
        { name: 'buy_qty', label: 'Buy Quantity', type: 'number', placeholder: '1' },
        { name: 'get_qty', label: 'Get Free Quantity', type: 'number', placeholder: '1' }
      ]
    },
    CASHBACK: {
      id: 'cashback',
      label: 'Cashback / Points',
      icon: '💰',
      fields: [{ name: 'points', label: 'Points per ₹100', type: 'number', placeholder: 'e.g. 5' }]
    }
  };