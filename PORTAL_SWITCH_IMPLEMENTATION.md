# Multi-Organization Portal Switch Implementation

## Overview

This implementation allows users who belong to multiple Auth0 Organizations to be routed to their default portal based on a role/attribute, while still being able to switch between portals.

## Key Components

### 1. User Configuration (app_metadata)

```json
{
  "default_portal": "partner"  // or "customer"
}
```

### 2. Auth0 Action (Post-Login)

The Action checks three things:
- Which portal/org the user is logging into
- User's `default_portal` from app_metadata
- Whether `portal_switch=true` was passed in the auth request

**Logic:**
```javascript
// If user is switching portals, skip default routing
if (isPortalSwitch) return;

// If user is on wrong default portal, set redirect claim
if (defaultPortal !== currentPortal) {
  api.idToken.setCustomClaim('redirect_to', correctPortalUrl);
}
```

### 3. Client-Side Handler (OrgAccessHandler)

Handles three scenarios:
1. **`?switch=true`** - User clicked "Switch Portal" button
2. **`?auto_login=true`** - User was redirected from other portal
3. **`redirect_to` claim** - User needs to be routed to default portal

## Flow Examples

### Example 1: Direct Login to Non-Default Portal

User `rory@example.com` has `default_portal: "partner"` but goes to Customer Portal:

```
1. User → Customer Portal → Click Login
2. Auth0 authenticates → Action sets redirect_to: "partner-portal"
3. Customer Portal sees redirect_to → redirects to Partner Portal?auto_login=true
4. Partner Portal triggers login with portal_switch=true
5. User lands on Partner Portal, logged in ✓
```

### Example 2: Explicit Portal Switch

User is on Partner Portal and wants to switch to Customer Portal:

```
1. User clicks "Switch to Customer Portal"
2. Navigate to Customer Portal?switch=true
3. Customer Portal triggers login with portal_switch=true
4. Action sees portal_switch → does NOT set redirect_to
5. User stays on Customer Portal ✓
```

## Implementation Details

### Switch Button (Navbar)
```javascript
const handleSwitchPortal = () => {
  window.location.href = `${otherPortalUrl}?switch=true`;
};
```

### Login Trigger with Switch Flag
```javascript
if (isSwitch === 'true' || autoLogin === 'true') {
  loginWithRedirect({
    authorizationParams: { portal_switch: 'true' }
  });
}
```

### Action Portal Switch Detection
```javascript
const isPortalSwitch = event.request?.query?.portal_switch === 'true';
```

## Organization Setup

| Organization | Portal | Org ID |
|--------------|--------|--------|
| Customers | Customer Portal (3001) | org_aliQe0zX39boKRHr |
| Partners | Partner Portal (3002) | org_CdKNmm3bPBykVvl2 |

## User Access Matrix

| User | Customers Org | Partners Org | Default | Behavior |
|------|---------------|--------------|---------|----------|
| Single-org user | ✓ | ✗ | customer | Can only access Customer Portal |
| Single-org user | ✗ | ✓ | partner | Can only access Partner Portal |
| Dual-org user | ✓ | ✓ | partner | Routed to Partner, can switch to Customer |
