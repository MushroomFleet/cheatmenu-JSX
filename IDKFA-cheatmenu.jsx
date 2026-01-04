import { useState, useEffect, useCallback } from 'react';

/**
 * IDKFA-cheatmenu.jsx
 * 
 * A hidden debug/cheat menu component inspired by DOOM's iconic IDKFA cheat code.
 * Type "IDKFA" within 1.5 seconds to reveal the debug toggle.
 * 
 * Usage: Import and place <IDKFACheatMenu onCheatChange={handler} /> in your app.
 * The onCheatChange callback receives the current cheat state object.
 */

const CHEAT_SEQUENCE = ['i', 'd', 'k', 'f', 'a'];
const SEQUENCE_TIMEOUT = 1500; // 1.5 seconds to complete the sequence

export default function IDKFACheatMenu({ onCheatChange }) {
  // Activation state
  const [isRevealed, setIsRevealed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [keySequence, setKeySequence] = useState([]);
  const [lastKeyTime, setLastKeyTime] = useState(0);
  const [showActivationFlash, setShowActivationFlash] = useState(false);

  // Cheat states
  const [cheats, setCheats] = useState({
    godMode: false,
    infiniteAmmo: false,
    infiniteCurrency: false,
    unlockAll: false,
  });

  // Handle cheat toggle
  const toggleCheat = useCallback((cheatKey) => {
    setCheats(prev => {
      const newCheats = { ...prev, [cheatKey]: !prev[cheatKey] };
      onCheatChange?.(newCheats);
      return newCheats;
    });
  }, [onCheatChange]);

  // Enable all cheats at once
  const enableAll = useCallback(() => {
    const allEnabled = {
      godMode: true,
      infiniteAmmo: true,
      infiniteCurrency: true,
      unlockAll: true,
    };
    setCheats(allEnabled);
    onCheatChange?.(allEnabled);
  }, [onCheatChange]);

  // Disable all cheats
  const disableAll = useCallback(() => {
    const allDisabled = {
      godMode: false,
      infiniteAmmo: false,
      infiniteCurrency: false,
      unlockAll: false,
    };
    setCheats(allDisabled);
    onCheatChange?.(allDisabled);
  }, [onCheatChange]);

  // Listen for IDKFA sequence
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      const key = e.key.toLowerCase();
      const now = Date.now();
      
      // Reset sequence if too much time has passed
      if (now - lastKeyTime > SEQUENCE_TIMEOUT && keySequence.length > 0) {
        setKeySequence([]);
      }
      
      setLastKeyTime(now);
      
      // Check if this key continues the sequence
      const expectedIndex = keySequence.length;
      if (key === CHEAT_SEQUENCE[expectedIndex]) {
        const newSequence = [...keySequence, key];
        setKeySequence(newSequence);
        
        // Check if sequence is complete
        if (newSequence.length === CHEAT_SEQUENCE.length) {
          setIsRevealed(true);
          setKeySequence([]);
          setShowActivationFlash(true);
          setTimeout(() => setShowActivationFlash(false), 500);
        }
      } else if (key === CHEAT_SEQUENCE[0]) {
        // Start new sequence
        setKeySequence([key]);
      } else {
        // Wrong key, reset
        setKeySequence([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keySequence, lastKeyTime]);

  // Count active cheats
  const activeCount = Object.values(cheats).filter(Boolean).length;

  return (
    <>
      {/* Activation flash effect */}
      {showActivationFlash && (
        <div style={styles.activationFlash} />
      )}

      {/* Debug toggle button - only visible after IDKFA sequence */}
      {isRevealed && (
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            ...styles.toggleButton,
            ...(activeCount > 0 ? styles.toggleButtonActive : {}),
          }}
          title="IDKFA Debug Menu"
        >
          <span style={styles.toggleIcon}>⚙</span>
          {activeCount > 0 && (
            <span style={styles.badge}>{activeCount}</span>
          )}
        </button>
      )}

      {/* Cheat menu panel */}
      {isRevealed && isMenuOpen && (
        <div style={styles.menuPanel}>
          <div style={styles.menuHeader}>
            <span style={styles.menuTitle}>🎮 IDKFA DEBUG MENU</span>
            <button 
              onClick={() => setIsMenuOpen(false)}
              style={styles.closeButton}
            >
              ✕
            </button>
          </div>
          
          <div style={styles.menuSubtitle}>
            "He who types IDKFA shall receive all keys, firearms, and ammo."
          </div>

          <div style={styles.cheatList}>
            <CheatToggle
              label="God Mode"
              description="Invulnerability to all damage"
              icon="🛡️"
              enabled={cheats.godMode}
              onToggle={() => toggleCheat('godMode')}
            />
            
            <CheatToggle
              label="Infinite Ammo / Energy"
              description="Unlimited ammunition and energy"
              icon="♾️"
              enabled={cheats.infiniteAmmo}
              onToggle={() => toggleCheat('infiniteAmmo')}
            />
            
            <CheatToggle
              label="Infinite Currency"
              description="Unlimited shop currency"
              icon="💰"
              enabled={cheats.infiniteCurrency}
              onToggle={() => toggleCheat('infiniteCurrency')}
            />
            
            <CheatToggle
              label="Unlock All Items"
              description="All items unlocked (including secrets)"
              icon="🔓"
              enabled={cheats.unlockAll}
              onToggle={() => toggleCheat('unlockAll')}
            />
          </div>

          <div style={styles.buttonRow}>
            <button onClick={enableAll} style={styles.actionButton}>
              Enable All
            </button>
            <button onClick={disableAll} style={{...styles.actionButton, ...styles.disableButton}}>
              Disable All
            </button>
          </div>

          <div style={styles.footer}>
            Press ESC to close • Cheats persist until disabled
          </div>
        </div>
      )}
    </>
  );
}

// Individual cheat toggle component
function CheatToggle({ label, description, icon, enabled, onToggle }) {
  return (
    <div 
      style={{
        ...styles.cheatItem,
        ...(enabled ? styles.cheatItemEnabled : {}),
      }}
      onClick={onToggle}
    >
      <span style={styles.cheatIcon}>{icon}</span>
      <div style={styles.cheatInfo}>
        <span style={styles.cheatLabel}>{label}</span>
        <span style={styles.cheatDescription}>{description}</span>
      </div>
      <div style={{
        ...styles.toggle,
        ...(enabled ? styles.toggleOn : {}),
      }}>
        <div style={{
          ...styles.toggleKnob,
          ...(enabled ? styles.toggleKnobOn : {}),
        }} />
      </div>
    </div>
  );
}

// Styles object
const styles = {
  activationFlash: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(255, 0, 0, 0.3)',
    pointerEvents: 'none',
    zIndex: 99999,
    animation: 'fadeOut 0.5s ease-out forwards',
  },
  
  toggleButton: {
    position: 'fixed',
    top: '16px',
    right: '16px',
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    border: '2px solid #333',
    backgroundColor: '#1a1a2e',
    color: '#888',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
  },
  
  toggleButtonActive: {
    borderColor: '#ff4444',
    backgroundColor: '#2a1a1a',
    color: '#ff4444',
    boxShadow: '0 4px 12px rgba(255, 68, 68, 0.3)',
  },
  
  toggleIcon: {
    fontSize: '24px',
  },
  
  badge: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: '#ff4444',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  menuPanel: {
    position: 'fixed',
    top: '72px',
    right: '16px',
    width: '340px',
    backgroundColor: '#12121a',
    border: '2px solid #333',
    borderRadius: '16px',
    zIndex: 10000,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6)',
    overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  
  menuHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    backgroundColor: '#1a1a2e',
    borderBottom: '1px solid #333',
  },
  
  menuTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#ff4444',
    letterSpacing: '1px',
  },
  
  closeButton: {
    background: 'none',
    border: 'none',
    color: '#666',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'all 0.2s',
  },
  
  menuSubtitle: {
    padding: '12px 16px',
    fontSize: '11px',
    color: '#666',
    fontStyle: 'italic',
    borderBottom: '1px solid #222',
    textAlign: 'center',
  },
  
  cheatList: {
    padding: '8px',
  },
  
  cheatItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginBottom: '4px',
    backgroundColor: 'transparent',
  },
  
  cheatItemEnabled: {
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
  },
  
  cheatIcon: {
    fontSize: '24px',
    width: '32px',
    textAlign: 'center',
  },
  
  cheatInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  
  cheatLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#eee',
  },
  
  cheatDescription: {
    fontSize: '11px',
    color: '#888',
  },
  
  toggle: {
    width: '44px',
    height: '24px',
    borderRadius: '12px',
    backgroundColor: '#333',
    padding: '2px',
    transition: 'all 0.2s',
    flexShrink: 0,
  },
  
  toggleOn: {
    backgroundColor: '#ff4444',
  },
  
  toggleKnob: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: '#888',
    transition: 'all 0.2s',
    transform: 'translateX(0)',
  },
  
  toggleKnobOn: {
    backgroundColor: 'white',
    transform: 'translateX(20px)',
  },
  
  buttonRow: {
    display: 'flex',
    gap: '8px',
    padding: '8px 16px 16px',
  },
  
  actionButton: {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#ff4444',
    color: 'white',
    fontWeight: '600',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  
  disableButton: {
    backgroundColor: '#333',
    color: '#aaa',
  },
  
  footer: {
    padding: '12px',
    fontSize: '10px',
    color: '#555',
    textAlign: 'center',
    borderTop: '1px solid #222',
    backgroundColor: '#0a0a0f',
  },
};

// Add keyframe animation for the activation flash
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);
}
