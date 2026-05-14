# Smart Restaurant — Online Ordering System
**ISYS 565 Final Project** · Alex Lardizabal · Zibin Rong · Daniel Li

## Files

| File | Description |
|---|---|
| `Presentation.html` | Fully functional ordering app (Ember theme, React) |
| `server.js` | Node.js mock server — serves the app and handles `POST /api/orders` |

## Running the app

### Option A — With the mock server (recommended)
Shows the real HTTP POST request in Chrome DevTools → Network tab.

**Requires:** [Node.js](https://nodejs.org) (no extra packages needed)

```bash
node server.js
```

Then open **http://localhost:3000** in Chrome.

The terminal will log each order as it comes in:
```
[2:14:33 PM]  POST /api/orders → 200  PTR-3127
```

### Option B — Open directly in browser
Works offline. The fetch is intercepted in JavaScript so it won't appear in the Network tab, but the full ordering flow still works.

Double-click `Presentation.html`, or drag it into Chrome.

## Network stack (PPTX slide 6)

When an order is placed via Option A the full stack is exercised:

```
DNS resolve → TCP handshake → HTTP POST /api/orders → JSON response → UI confirmation
```

| Layer | Detail |
|---|---|
| Application | HTTP/1.1 POST with `Content-Type: application/json` |
| Transport | TCP (guaranteed delivery) |
| Security | CORS headers; TLS 1.3 in production |
| Mock server | Returns `{ success, orderId, txnId, eta }` after ~80–220 ms simulated latency |

## Ordering flow

1. **Home** — browse featured items, view stats
2. **Menu** — filter by category, search, open item detail modal
3. **Item modal** — customize (size, cook, add-ons), set qty, add to cart
4. **Cart drawer** — review items, subtotal/tax/total, proceed to checkout
5. **Checkout** — contact, pickup/delivery, payment form → `fetch POST /api/orders`
6. **Confirmation** — order ID, ETA, animated status tracker, network log showing request/response
