# 💨 Post-Deployment Smoke Test Checklist

### 1. Global Navigation & Core Routes
- [ ] Homepage loads in < 1.5s (above-fold).
- [ ] Match Center displays active tactical signatures.
- [ ] News masonry grid renders high-resolution imagery.
- [ ] Design System page displays correct branding tokens.

### 2. Tactical Search
- [ ] `Cmd+K` launches command palette instantly.
- [ ] Fuzzy search returns relevant teams and players.
- [ ] Recent search history persists after navigation.

### 3. Authentication & Security
- [ ] Register/Login flow completes with valid JWT.
- [ ] Unauthorised operatives are blocked from `/dashboard`.
- [ ] CSP headers are verified in Network tab.
- [ ] XSS payloads in search are successfully neutralized.

### 4. Real-Time Stream
- [ ] Socket.io connects successfully (check console).
- [ ] Score ticker updates without manual refresh.
- [ ] Browser notifications trigger on goal events (simulated).

### 5. Mobile Intelligence
- [ ] Navbar hamburger menu functions on touch devices.
- [ ] Filter pills are scrollable on small viewports.
- [ ] Match cards scale correctly for mobile viewports.
