import { daysFromToday } from './dates.js'

// Fake purchase requests. Amounts in RON. requesterEmail links a request to a
// demo account (Maria D. is user@example.com, the Requester).
export const purchaseRequests = [
  { id: 'PR-016', title: 'Bar stools (6x)', requestedBy: 'Ion M.', requesterEmail: 'ion@example.com', location: 'bar', date: daysFromToday(-1), total: 3400, status: 'Pending' },
  { id: 'PR-015', title: 'Bed linen (40 sets)', requestedBy: 'Maria D.', requesterEmail: 'user@example.com', location: 'housekeeping', date: daysFromToday(-2), total: 12450, status: 'Pending' },
  { id: 'PR-014', title: 'Wine glasses (48x)', requestedBy: 'Ana P.', requesterEmail: 'ana@example.com', location: 'bar', date: daysFromToday(-3), total: 860, status: 'Approved' },
  { id: 'PR-013', title: 'Vacuum sealer', requestedBy: 'Maria D.', requesterEmail: 'user@example.com', location: 'kitchen', date: daysFromToday(-4), total: 4500, status: 'Rejected' },
  { id: 'PR-012', title: 'Chef knives set', requestedBy: 'Dan C.', requesterEmail: 'dan@example.com', location: 'kitchen', date: daysFromToday(-5), total: 3900, status: 'Pending' },
  { id: 'PR-011', title: 'Lobby sofas (2x)', requestedBy: 'Maria D.', requesterEmail: 'user@example.com', location: 'housekeeping', date: daysFromToday(-6), total: 6800, status: 'Approved' },
  { id: 'PR-010', title: 'Coffee machine', requestedBy: 'Ana P.', requesterEmail: 'ana@example.com', location: 'bar', date: daysFromToday(-9), total: 2100, status: 'Pending' },
  { id: 'PR-009', title: 'Towels (100x)', requestedBy: 'Maria D.', requesterEmail: 'user@example.com', location: 'housekeeping', date: daysFromToday(-10), total: 2900, status: 'Pending' },
  { id: 'PR-008', title: 'Paint for rooms 101-110', requestedBy: 'George T.', requesterEmail: 'george@example.com', location: 'maintenance', date: daysFromToday(-16), total: 1850, status: 'Pending' },
  { id: 'PR-007', title: 'Blender, professional', requestedBy: 'Dan C.', requesterEmail: 'dan@example.com', location: 'kitchen', date: daysFromToday(-20), total: 1450, status: 'Ordered' },
  { id: 'PR-006', title: 'Cleaning trolley', requestedBy: 'Maria D.', requesterEmail: 'user@example.com', location: 'housekeeping', date: daysFromToday(-25), total: 1200, status: 'Ordered' },
  { id: 'PR-005', title: 'Ice machine', requestedBy: 'Ana P.', requesterEmail: 'ana@example.com', location: 'bar', date: daysFromToday(-31), total: 5600, status: 'Pending' },
]
