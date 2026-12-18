export const offers = [
  {
    id: 'o1',
    code: 'FOLIE10',
    title: 'First chapter offer',
    subtitle: '10% off your first order',
    description:
      'A welcome for new readers. Ten percent off any order, with no minimum spend. Applied at checkout.',
    detail: 'Use code FOLIE10. One use per customer. Cannot be combined with other offers.',
    type: 'percentage',
    value: 10,
    minimumSpend: 0,
    expires: '2026-12-31',
    accent: 'olive',
  },
  {
    id: 'o2',
    code: 'READMORE15',
    title: 'The reading room',
    subtitle: '15% off orders over €50',
    description:
      'Fill your shelf. Save fifteen percent when your basket reaches fifty euro, across every collection.',
    detail: 'Use code READMORE15. Minimum spend €50. One use per order.',
    type: 'percentage',
    value: 15,
    minimumSpend: 50,
    expires: '2026-09-30',
    accent: 'gold',
  },
  {
    id: 'o3',
    code: 'FREEPOST',
    title: 'Complimentary delivery',
    subtitle: 'Free standard shipping',
    description:
      'On every order, wherever you are reading. Standard delivery is on us — beautifully packed, as always.',
    detail: 'Use code FREEPOST. Standard tracked delivery only.',
    type: 'shipping',
    value: 0,
    minimumSpend: 0,
    expires: '2026-12-31',
    accent: 'accent',
  },
]

export const coupons = {
  FOLIE10: { code: 'FOLIE10', type: 'percentage', value: 10, minimumSpend: 0, label: '10% welcome offer' },
  READMORE15: { code: 'READMORE15', type: 'percentage', value: 15, minimumSpend: 50, label: '15% reading room offer' },
  FREEPOST: { code: 'FREEPOST', type: 'shipping', value: 0, minimumSpend: 0, label: 'Free standard shipping' },
  GIFT20: { code: 'GIFT20', type: 'fixed', value: 20, minimumSpend: 0, label: '€20 gift card credit' },
}

export const deliveryMethods = [
  {
    id: 'standard',
    name: 'Standard delivery',
    description: '3–5 working days, tracked',
    price: 5.9,
    estimate: 'Arrives in 3–5 working days',
  },
  {
    id: 'express',
    name: 'Express delivery',
    description: '1–2 working days, tracked',
    price: 12.9,
    estimate: 'Arrives in 1–2 working days',
  },
  {
    id: 'collect',
    name: 'FOLIÉ collection point',
    description: 'Collect from our Dublin reading room',
    price: 0,
    estimate: 'Ready to collect in 2 working days',
  },
]

export default offers
