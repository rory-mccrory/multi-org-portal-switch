# Auth0 Multi-Portal Demo

Demo application showcasing Auth0's ability to route users to different environments (Customer vs Partner portals) based on user attributes, with seamless SSO-based portal switching.

## Project Structure

```
auth0-multi-portal-demo/
├── AUTH0_ROUTING_PLAN.md      # Architecture and implementation plan
├── README.md                   # This file
├── customer-portal/            # Customer Portal SPA (Port 3001)
│   └── src/
│       ├── auth/               # Auth0 provider configuration
│       ├── components/         # Navbar, Footer
│       └── pages/              # Home, Dashboard, Profile
└── partner-portal/             # Partner Portal SPA (Port 3002)
    └── src/
        ├── auth/               # Auth0 provider configuration
        ├── components/         # Navbar, Footer
        └── pages/              # Home, Dashboard, Profile
```

## Quick Start

### 1. Install Dependencies

```bash
cd customer-portal && npm install
cd ../partner-portal && npm install
```

### 2. Configure Auth0

Copy the environment example files and fill in your Auth0 credentials:

```bash
# Customer Portal
cp customer-portal/.env.example customer-portal/.env

# Partner Portal
cp partner-portal/.env.example partner-portal/.env
```

Edit each `.env` file with your Auth0 tenant details:

**customer-portal/.env**
```
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=<customer-portal-client-id>
VITE_AUTH0_AUDIENCE=your-api-identifier
VITE_PARTNER_PORTAL_URL=http://localhost:3002
```

**partner-portal/.env**
```
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=<partner-portal-client-id>
VITE_AUTH0_AUDIENCE=your-api-identifier
VITE_CUSTOMER_PORTAL_URL=http://localhost:3001
```

### 3. Run the Applications

In separate terminal windows:

```bash
# Terminal 1 - Customer Portal
cd customer-portal && npm run dev

# Terminal 2 - Partner Portal
cd partner-portal && npm run dev
```

- Customer Portal: http://localhost:3001
- Partner Portal: http://localhost:3002

## Auth0 Configuration Required

### Applications

Create two SPA applications in Auth0:

1. **Customer Portal**
   - Application Type: Single Page Application
   - Allowed Callback URLs: `http://localhost:3001`
   - Allowed Logout URLs: `http://localhost:3001`
   - Allowed Web Origins: `http://localhost:3001`

2. **Partner Portal**
   - Application Type: Single Page Application
   - Allowed Callback URLs: `http://localhost:3002`
   - Allowed Logout URLs: `http://localhost:3002`
   - Allowed Web Origins: `http://localhost:3002`

### Post-Login Action (Optional)

Create an Action to set custom claims based on user metadata:

```javascript
exports.onExecutePostLogin = async (event, api) => {
  const portalType = event.user.app_metadata?.portal_type || 'customer';
  const allowedPortals = event.user.app_metadata?.allowed_portals || ['customer'];

  api.idToken.setCustomClaim('https://yourapp.com/portal_type', portalType);
  api.idToken.setCustomClaim('https://yourapp.com/allowed_portals', allowedPortals);
};
```

### User Metadata

Set user `app_metadata` to control portal access:

```json
{
  "portal_type": "partner",
  "allowed_portals": ["customer", "partner"]
}
```

## Features Demonstrated

- **Single Sign-On (SSO)**: Users authenticate once and can switch between portals without re-authenticating
- **User Profile Display**: Shows Auth0 user data and custom claims
- **Protected Routes**: Dashboard and Profile pages require authentication
- **Portal Switching**: Navbar button to switch between Customer and Partner portals
- **Distinct Branding**: Blue/indigo theme for Customer Portal, green/emerald for Partner Portal

## Key Files

| File | Purpose |
|------|---------|
| `src/auth/AuthProvider.jsx` | Configures Auth0 SDK with environment variables |
| `src/components/Navbar.jsx` | Navigation with login/logout and portal switching |
| `src/pages/Profile.jsx` | Displays user data including custom claims |
| `src/App.jsx` | Routes and protected route wrapper |
