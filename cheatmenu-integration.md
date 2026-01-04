# IDKFA Cheat Menu Integration Guide

A comprehensive guide for integrating the IDKFA debug/cheat menu into your React game project.

---

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Codebase Analysis](#codebase-analysis)
4. [Installation](#installation)
5. [Basic Integration](#basic-integration)
6. [Wiring Cheat States](#wiring-cheat-states)
7. [Customization](#customization)
8. [Security Considerations](#security-considerations)
9. [Troubleshooting](#troubleshooting)

---

## Overview

The IDKFA Cheat Menu is a hidden debug panel activated by typing the classic DOOM cheat code "IDKFA" within 1.5 seconds. Once revealed, it provides toggles for common game cheats:

| Cheat | Key | Description |
|-------|-----|-------------|
| God Mode | `godMode` | Invulnerability to damage |
| Infinite Ammo/Energy | `infiniteAmmo` | Unlimited ammunition and energy |
| Infinite Currency | `infiniteCurrency` | Unlimited shop/in-game currency |
| Unlock All | `unlockAll` | All items unlocked (including secrets) |

---

## Prerequisites

- React 16.8+ (requires Hooks)
- A game/application with state management for player stats, inventory, etc.
- Basic understanding of React state and props

---

## Codebase Analysis

Before integrating, analyze your target codebase to identify key integration points.

### Step 1: Identify State Management

Locate where your game manages player state. Look for:

```
□ Global state (Redux, Zustand, Jotai, Context API)
□ Local component state (useState in main game component)
□ Custom game engine state
```

**Common file patterns to search:**

```bash
# Find state management files
grep -r "createStore\|useReducer\|createContext" src/
grep -r "playerState\|gameState\|health\|inventory" src/

# Find player/game related components
find src/ -name "*Player*" -o -name "*Game*" -o -name "*State*"
```

### Step 2: Map Cheat States to Game Systems

Create a mapping document for your specific game:

```markdown
| Cheat Key        | Your Game System          | File Location              |
|------------------|---------------------------|----------------------------|
| godMode          | player.takeDamage()       | src/systems/combat.js      |
| infiniteAmmo     | weapon.consumeAmmo()      | src/systems/weapons.js     |
| infiniteCurrency | shop.purchase()           | src/components/Shop.jsx    |
| unlockAll        | inventory.isUnlocked()    | src/systems/inventory.js   |
```

### Step 3: Identify Entry Point

Find where to mount the cheat menu component:

```
□ App.jsx / App.tsx (root component)
□ Game.jsx (main game container)
□ Layout.jsx (if using layouts)
□ HUD.jsx (heads-up display component)
```

The component should be mounted at a high level to ensure it's always accessible.

---

## Installation

### Option A: Direct File Copy

1. Copy `IDKFA-cheatmenu.jsx` to your components directory:

```bash
cp IDKFA-cheatmenu.jsx src/components/debug/
```

2. Adjust imports if using TypeScript (rename to `.tsx` and add types)

### Option B: As a Module

Create an index file for cleaner imports:

```javascript
// src/components/debug/index.js
export { default as IDKFACheatMenu } from './IDKFA-cheatmenu';
```

---

## Basic Integration

### Minimal Setup

```jsx
// App.jsx
import IDKFACheatMenu from './components/debug/IDKFA-cheatmenu';

function App() {
  const handleCheatChange = (cheats) => {
    console.log('Cheats updated:', cheats);
    // Wire to your game state here
  };

  return (
    <div className="app">
      <IDKFACheatMenu onCheatChange={handleCheatChange} />
      {/* Your game content */}
    </div>
  );
}
```

### With Context API

```jsx
// contexts/CheatContext.jsx
import { createContext, useContext, useState } from 'react';

const CheatContext = createContext(null);

export function CheatProvider({ children }) {
  const [cheats, setCheats] = useState({
    godMode: false,
    infiniteAmmo: false,
    infiniteCurrency: false,
    unlockAll: false,
  });

  return (
    <CheatContext.Provider value={{ cheats, setCheats }}>
      {children}
    </CheatContext.Provider>
  );
}

export const useCheats = () => useContext(CheatContext);
```

```jsx
// App.jsx
import { CheatProvider, useCheats } from './contexts/CheatContext';
import IDKFACheatMenu from './components/debug/IDKFA-cheatmenu';

function GameWithCheats() {
  const { setCheats } = useCheats();
  
  return (
    <>
      <IDKFACheatMenu onCheatChange={setCheats} />
      <Game />
    </>
  );
}

function App() {
  return (
    <CheatProvider>
      <GameWithCheats />
    </CheatProvider>
  );
}
```

### With Redux

```jsx
// store/cheatsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const cheatsSlice = createSlice({
  name: 'cheats',
  initialState: {
    godMode: false,
    infiniteAmmo: false,
    infiniteCurrency: false,
    unlockAll: false,
  },
  reducers: {
    setCheats: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setCheats } = cheatsSlice.actions;
export default cheatsSlice.reducer;
```

```jsx
// App.jsx
import { useDispatch } from 'react-redux';
import { setCheats } from './store/cheatsSlice';
import IDKFACheatMenu from './components/debug/IDKFA-cheatmenu';

function App() {
  const dispatch = useDispatch();
  
  return (
    <>
      <IDKFACheatMenu onCheatChange={(cheats) => dispatch(setCheats(cheats))} />
      <Game />
    </>
  );
}
```

---

## Wiring Cheat States

### God Mode Implementation

```jsx
// In your damage/combat system
function Player({ health, setHealth }) {
  const { cheats } = useCheats();
  
  const takeDamage = (amount) => {
    if (cheats.godMode) {
      console.log('[CHEAT] Damage blocked by God Mode');
      return; // No damage taken
    }
    setHealth((prev) => Math.max(0, prev - amount));
  };
  
  // Alternative: Show visual feedback when God Mode blocks damage
  const takeDamageWithFeedback = (amount) => {
    if (cheats.godMode) {
      showFloatingText('BLOCKED', { color: 'gold' });
      playSound('godmode_block');
      return;
    }
    setHealth((prev) => Math.max(0, prev - amount));
  };
}
```

### Infinite Ammo/Energy Implementation

```jsx
// In your weapon/ability system
function useWeapon(weaponId) {
  const { cheats } = useCheats();
  const [ammo, setAmmo] = useState(30);
  
  const fire = () => {
    if (!cheats.infiniteAmmo && ammo <= 0) {
      playSound('empty_clip');
      return false;
    }
    
    if (!cheats.infiniteAmmo) {
      setAmmo((prev) => prev - 1);
    }
    
    // Fire weapon logic...
    return true;
  };
  
  // For display purposes
  const displayAmmo = cheats.infiniteAmmo ? '∞' : ammo;
  
  return { fire, ammo, displayAmmo };
}
```

### Infinite Currency Implementation

```jsx
// In your shop/economy system
function Shop({ items }) {
  const { cheats } = useCheats();
  const [currency, setCurrency] = useState(1000);
  
  const purchase = (item) => {
    if (!cheats.infiniteCurrency && currency < item.price) {
      showNotification('Not enough funds!');
      return false;
    }
    
    if (!cheats.infiniteCurrency) {
      setCurrency((prev) => prev - item.price);
    }
    
    addToInventory(item);
    return true;
  };
  
  // Display price as "FREE" when cheat active
  const getDisplayPrice = (price) => {
    return cheats.infiniteCurrency ? 'FREE' : `$${price}`;
  };
}
```

### Unlock All Implementation

```jsx
// In your inventory/progression system
function useInventory() {
  const { cheats } = useCheats();
  const [unlockedItems, setUnlockedItems] = useState(['pistol', 'knife']);
  
  const isUnlocked = (itemId) => {
    if (cheats.unlockAll) return true;
    return unlockedItems.includes(itemId);
  };
  
  const getAvailableItems = (allItems) => {
    if (cheats.unlockAll) return allItems;
    return allItems.filter((item) => unlockedItems.includes(item.id));
  };
  
  return { isUnlocked, getAvailableItems };
}
```

---

## Customization

### Adding Custom Cheats

Modify the component to add game-specific cheats:

```jsx
// In IDKFA-cheatmenu.jsx, update the initial state:
const [cheats, setCheats] = useState({
  godMode: false,
  infiniteAmmo: false,
  infiniteCurrency: false,
  unlockAll: false,
  // Add your custom cheats:
  noClip: false,        // Walk through walls
  speedBoost: false,    // 2x movement speed
  oneHitKill: false,    // Enemies die in one hit
  invisibility: false,  // Enemies can't see player
});
```

Then add corresponding UI toggles in the component's render section.

### Changing the Activation Sequence

```jsx
// Change from IDKFA to your custom sequence
const CHEAT_SEQUENCE = ['i', 'd', 'd', 'q', 'd']; // IDDQD (DOOM god mode)
const SEQUENCE_TIMEOUT = 2000; // Increase timeout to 2 seconds
```

### Custom Styling

Override styles by passing a `style` prop or modifying the internal styles object:

```jsx
// Option 1: CSS Variables (add to your global CSS)
:root {
  --cheat-menu-primary: #ff4444;
  --cheat-menu-bg: #12121a;
  --cheat-menu-border: #333;
}

// Option 2: Modify styles object in component
const styles = {
  menuPanel: {
    // ... existing styles
    backgroundColor: 'var(--cheat-menu-bg, #12121a)',
  },
};
```

### Conditional Rendering (Dev Only)

```jsx
// Only include in development builds
function App() {
  return (
    <>
      {process.env.NODE_ENV === 'development' && (
        <IDKFACheatMenu onCheatChange={handleCheatChange} />
      )}
      <Game />
    </>
  );
}
```

### Environment-Based Activation

```jsx
// Allow in dev, require special flag in production
const CHEAT_ENABLED = 
  process.env.NODE_ENV === 'development' || 
  process.env.REACT_APP_ENABLE_CHEATS === 'true' ||
  window.location.search.includes('debug=1');

function App() {
  return (
    <>
      {CHEAT_ENABLED && <IDKFACheatMenu onCheatChange={handleCheatChange} />}
      <Game />
    </>
  );
}
```

---

## Security Considerations

### For Single-Player Games

Cheats are generally fine. Consider:
- Disabling achievements when cheats are active
- Adding a "cheated" flag to save files
- Showing indicator on screen that cheats were used

```jsx
const [cheatedThisSession, setCheatedThisSession] = useState(false);

const handleCheatChange = (cheats) => {
  if (Object.values(cheats).some(Boolean)) {
    setCheatedThisSession(true);
    disableAchievements();
  }
  setCheats(cheats);
};
```

### For Multiplayer Games

**⚠️ IMPORTANT: Client-side cheats must NEVER be used in multiplayer games with server authority.**

If your game has multiplayer:

1. **Remove the component entirely from multiplayer modes**
2. **Server-side validation is mandatory** - never trust client state
3. **Use server-authoritative game logic** for all competitive features

```jsx
// Example: Disable cheats in multiplayer
function App() {
  const { gameMode } = useGameState();
  const isMultiplayer = gameMode === 'pvp' || gameMode === 'coop';
  
  return (
    <>
      {!isMultiplayer && <IDKFACheatMenu onCheatChange={handleCheatChange} />}
      <Game />
    </>
  );
}
```

### Build Stripping

For production builds where you want zero cheat code:

```jsx
// Use build-time dead code elimination
if (process.env.REACT_APP_INCLUDE_CHEATS === 'true') {
  const IDKFACheatMenu = require('./components/debug/IDKFA-cheatmenu').default;
  // Use component...
}
```

---

## Troubleshooting

### Cheat Menu Not Appearing

| Issue | Solution |
|-------|----------|
| Typing too slow | Complete IDKFA within 1.5 seconds |
| Keys not registering | Ensure focus is on the page, not an input field |
| Component not mounted | Check that component is in the render tree |
| Z-index conflict | Increase `zIndex` in styles (default: 10000) |

### Cheats Not Affecting Game

1. **Verify callback is wired:**
   ```jsx
   <IDKFACheatMenu onCheatChange={(c) => console.log('Cheats:', c)} />
   ```

2. **Check state propagation:**
   - Ensure context/redux is properly connected
   - Verify components are consuming cheat state

3. **Debug with React DevTools:**
   - Inspect cheat state in component tree
   - Watch for state updates on toggle

### Key Sequence Issues

```jsx
// Add debug logging to the component:
useEffect(() => {
  const handleKeyDown = (e) => {
    console.log('Key pressed:', e.key);
    console.log('Current sequence:', keySequence);
    // ... rest of handler
  };
}, []);
```

### Styling Conflicts

- Check for global CSS resets affecting the menu
- Ensure no `overflow: hidden` on parent containers
- Verify `position: fixed` is not being overridden

---

## Quick Reference

### Component Props

| Prop | Type | Description |
|------|------|-------------|
| `onCheatChange` | `(cheats: CheatState) => void` | Callback when any cheat is toggled |

### CheatState Object

```typescript
interface CheatState {
  godMode: boolean;
  infiniteAmmo: boolean;
  infiniteCurrency: boolean;
  unlockAll: boolean;
}
```

### Keyboard Shortcut

| Sequence | Timeout | Action |
|----------|---------|--------|
| I → D → K → F → A | 1.5s | Reveals debug toggle |

---

## Credits

Inspired by id Software's DOOM (1993) cheat codes:
- **IDKFA** - All keys, firearms, and ammo
- **IDDQD** - God mode (invulnerability)

*"He who types IDKFA shall receive all keys, firearms, and ammo."*

---

**Version:** 1.0.0  
**License:** MIT  
**Compatibility:** React 16.8+
