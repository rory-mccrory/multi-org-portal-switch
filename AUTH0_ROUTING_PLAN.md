# Auth0 Multi-Environment Routing Plan

## Overview
Route users to different Salesforce environments (Customer vs Partner) based on their profile attributes, with seamless portal switching without re-authentication.

## Architecture

```
┌─────────────────┐
│  Common Login   │
│     Page        │
└────────┬────────┘
         │ Login
         ▼
┌─────────────────┐
│    Auth0        │
│  Post-Login     │──► Check app_metadata.portal_type
│    Action       │──► Check app_metadata.allowed_portals
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐ ┌───────┐
│Customer│ │Partner│
│Portal  │ │Portal │
│(SFDC)  │ │(SFDC) │
└───┬────┘ └───┬───┘
    │          │
    └────┬─────┘
         │ Switch Portal (prompt=none)
         ▼
┌─────────────────┐
│  Auth0 Session  │ ◄── Existing session, no re-auth
│  (SSO Cookie)   │
└─────────────────┘
```

## Implementation Components

### 1. Auth0 Configuration
- Single Auth0 tenant for both portals
- Two Auth0 Applications (one per portal)
- Shared SSO session via Auth0 domain cookie

### 2. User Metadata Structure
```json
{
  "app_metadata": {
    "portal_type": "partner | customer",
    "allowed_portals": ["customer", "partner"],
    "salesforce_customer_id": "...",
    "salesforce_partner_id": "..."
  }
}
```

### 3. Post-Login Action
The Action will:
- Read user's `app_metadata.portal_type`
- Set custom claims in the ID token
- Determine target portal URL

### 4. Silent Authentication for Portal Switching
When switching portals:
- Use `prompt=none` parameter
- Leverages existing Auth0 SSO session
- No re-authentication required

## Demo Applications

### Customer Portal (Port 3001)
- Blue/indigo color scheme
- Customer-focused branding
- Routes: /, /profile, /dashboard

### Partner Portal (Port 3002)
- Green/emerald color scheme
- Partner-focused branding
- Routes: /, /profile, /dashboard

## Auth0 Setup Checklist
- [ ] Create Auth0 tenant
- [ ] Create "Customer Portal" Application (SPA)
- [ ] Create "Partner Portal" Application (SPA)
- [ ] Configure Allowed Callback URLs for both apps
- [ ] Create Post-Login Action for routing logic
- [ ] Set up test users with appropriate metadata

## Environment Variables Needed
```
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=xxx (different per portal)
VITE_AUTH0_AUDIENCE=your-api-identifier
VITE_PORTAL_TYPE=customer | partner
VITE_OTHER_PORTAL_URL=http://localhost:300x
```
