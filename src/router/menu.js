// The sidebar menu, as in the mockups (docs/pages.md, "Sidebar").
export const menu = [
  { items: [{ label: 'Dashboard', to: '/dashboard', icon: 'bi-speedometer2' }] },
  {
    title: 'Purchasing',
    items: [
      { label: 'Suppliers', to: '/suppliers', icon: 'bi-truck' },
      { label: 'Purchase requests', to: '/purchase-requests', icon: 'bi-file-earmark-text' },
      { label: 'Approvals', to: '/approvals', icon: 'bi-check2-square' },
      { label: 'Purchase orders', to: '/purchase-orders', icon: 'bi-cart' },
      { label: 'Standing orders', to: '/standing-orders', icon: 'bi-arrow-repeat' },
      { label: 'Goods receipts', to: '/goods-receipts', icon: 'bi-box-seam' },
      { label: 'Supplier invoices', to: '/supplier-invoices', icon: 'bi-receipt' },
    ],
  },
  {
    title: 'Inventory',
    items: [
      { label: 'Stock', to: '/stock', icon: 'bi-boxes' },
      { label: 'Stock issues', to: '/stock-issues', icon: 'bi-box-arrow-right' },
      { label: 'Staff meals', to: '/staff-meals', icon: 'bi-cup-hot' },
      { label: 'Stock count', to: '/stock-count', icon: 'bi-clipboard-check' },
      { label: 'Waste & loss', to: '/waste-loss', icon: 'bi-trash3' },
      { label: 'Equipment & furniture', to: '/equipment', icon: 'bi-lamp' },
    ],
  },
  {
    title: 'Admin',
    items: [
      { label: 'Locations', to: '/locations', icon: 'bi-geo-alt' },
      { label: 'Reports', to: '/reports', icon: 'bi-bar-chart' },
      { label: 'Users', to: '/users', icon: 'bi-people' },
    ],
  },
]
