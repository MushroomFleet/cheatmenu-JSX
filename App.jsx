import { useState } from 'react';
import IDKFACheatMenu from './IDKFA-cheatmenu';

export default function App() {
  const [cheats, setCheats] = useState({
    godMode: false,
    infiniteAmmo: false,
    infiniteCurrency: false,
    unlockAll: false,
  });
  
  const [playerStats, setPlayerStats] = useState({
    health: 100,
    maxHealth: 100,
    ammo: 30,
    energy: 50,
    currency: 250,
  });

  const handleCheatChange = (newCheats) => {
    setCheats(newCheats);
  };

  // Simulate taking damage
  const takeDamage = () => {
    if (cheats.godMode) return;
    setPlayerStats(prev => ({
      ...prev,
      health: Math.max(0, prev.health - 25),
    }));
  };

  // Simulate shooting
  const shoot = () => {
    if (cheats.infiniteAmmo) return;
    setPlayerStats(prev => ({
      ...prev,
      ammo: Math.max(0, prev.ammo - 1),
    }));
  };

  // Simulate purchasing
  const purchase = (cost) => {
    if (cheats.infiniteCurrency) return;
    setPlayerStats(prev => ({
      ...prev,
      currency: Math.max(0, prev.currency - cost),
    }));
  };

  return (
    <div style={styles.app}>
      {/* Cheat Menu Component */}
      <IDKFACheatMenu onCheatChange={handleCheatChange} />

      {/* Main Game UI */}
      <div style={styles.container}>
        <h1 style={styles.title}>🎮 DOOM-Style Cheat Menu Demo</h1>
        
        <div style={styles.hint}>
          <span style={styles.hintIcon}>💡</span>
          <span>Type <code style={styles.code}>IDKFA</code> within 1.5 seconds to reveal the cheat menu</span>
        </div>

        {/* Active Cheats Display */}
        <div style={styles.cheatsStatus}>
          <h3 style={styles.sectionTitle}>Active Cheats</h3>
          <div style={styles.cheatTags}>
            {cheats.godMode && <span style={styles.cheatTag}>🛡️ GOD MODE</span>}
            {cheats.infiniteAmmo && <span style={styles.cheatTag}>♾️ INFINITE AMMO</span>}
            {cheats.infiniteCurrency && <span style={styles.cheatTag}>💰 INFINITE $$$</span>}
            {cheats.unlockAll && <span style={styles.cheatTag}>🔓 ALL UNLOCKED</span>}
            {!Object.values(cheats).some(Boolean) && (
              <span style={styles.noCheat}>No cheats active</span>
            )}
          </div>
        </div>

        {/* Player Stats */}
        <div style={styles.statsPanel}>
          <h3 style={styles.sectionTitle}>Player Stats</h3>
          
          <div style={styles.statRow}>
            <span style={styles.statLabel}>❤️ Health</span>
            <div style={styles.barContainer}>
              <div 
                style={{
                  ...styles.bar,
                  ...styles.healthBar,
                  width: cheats.godMode ? '100%' : `${playerStats.health}%`,
                }}
              />
            </div>
            <span style={styles.statValue}>
              {cheats.godMode ? '∞' : playerStats.health} / {playerStats.maxHealth}
            </span>
          </div>

          <div style={styles.statRow}>
            <span style={styles.statLabel}>🔫 Ammo</span>
            <div style={styles.barContainer}>
              <div 
                style={{
                  ...styles.bar,
                  ...styles.ammoBar,
                  width: cheats.infiniteAmmo ? '100%' : `${(playerStats.ammo / 30) * 100}%`,
                }}
              />
            </div>
            <span style={styles.statValue}>
              {cheats.infiniteAmmo ? '∞' : playerStats.ammo} / 30
            </span>
          </div>

          <div style={styles.statRow}>
            <span style={styles.statLabel}>⚡ Energy</span>
            <div style={styles.barContainer}>
              <div 
                style={{
                  ...styles.bar,
                  ...styles.energyBar,
                  width: cheats.infiniteAmmo ? '100%' : `${playerStats.energy}%`,
                }}
              />
            </div>
            <span style={styles.statValue}>
              {cheats.infiniteAmmo ? '∞' : playerStats.energy} / 100
            </span>
          </div>

          <div style={styles.statRow}>
            <span style={styles.statLabel}>💎 Currency</span>
            <span style={{...styles.statValue, ...styles.currency}}>
              {cheats.infiniteCurrency ? '∞' : playerStats.currency.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Test Actions */}
        <div style={styles.actionsPanel}>
          <h3 style={styles.sectionTitle}>Test Actions</h3>
          <div style={styles.buttonGrid}>
            <button 
              onClick={takeDamage} 
              style={{...styles.actionBtn, ...styles.damageBtn}}
            >
              Take Damage (-25 HP)
            </button>
            <button 
              onClick={shoot} 
              style={{...styles.actionBtn, ...styles.shootBtn}}
            >
              Shoot (-1 Ammo)
            </button>
            <button 
              onClick={() => purchase(100)} 
              style={{...styles.actionBtn, ...styles.purchaseBtn}}
            >
              Buy Item (-100 💎)
            </button>
            <button 
              onClick={() => setPlayerStats({
                health: 100,
                maxHealth: 100,
                ammo: 30,
                energy: 50,
                currency: 250,
              })} 
              style={{...styles.actionBtn, ...styles.resetBtn}}
            >
              Reset Stats
            </button>
          </div>
        </div>

        {/* Locked Items */}
        <div style={styles.itemsPanel}>
          <h3 style={styles.sectionTitle}>Shop Items</h3>
          <div style={styles.itemGrid}>
            {[
              { name: 'Plasma Rifle', icon: '🔫', locked: true },
              { name: 'Rocket Launcher', icon: '🚀', locked: true },
              { name: 'BFG 9000', icon: '⚡', locked: true, secret: true },
              { name: 'Mega Armor', icon: '🛡️', locked: true },
              { name: 'Invisibility', icon: '👻', locked: true, secret: true },
              { name: 'Soul Cube', icon: '💀', locked: true, secret: true },
            ].map((item, i) => (
              <div 
                key={i} 
                style={{
                  ...styles.item,
                  ...(cheats.unlockAll ? styles.itemUnlocked : styles.itemLocked),
                }}
              >
                <span style={styles.itemIcon}>{item.icon}</span>
                <span style={styles.itemName}>{item.name}</span>
                {item.secret && <span style={styles.secretBadge}>SECRET</span>}
                {!cheats.unlockAll && <span style={styles.lockIcon}>🔒</span>}
                {cheats.unlockAll && <span style={styles.unlockIcon}>✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div style={styles.footer}>
          A tribute to id Software's DOOM • IDKFA = "Keys, Firearms, Ammo"
        </div>
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0f',
    color: '#fff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '24px',
    background: 'linear-gradient(135deg, #ff4444, #ff8844)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  hint: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '16px',
    backgroundColor: '#1a1a2e',
    borderRadius: '12px',
    marginBottom: '24px',
    fontSize: '14px',
    color: '#aaa',
  },
  hintIcon: {
    fontSize: '20px',
  },
  code: {
    backgroundColor: '#ff4444',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    fontWeight: 'bold',
    letterSpacing: '2px',
  },
  cheatsStatus: {
    backgroundColor: '#12121a',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '16px',
  },
  sectionTitle: {
    fontSize: '14px',
    color: '#888',
    marginBottom: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  cheatTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  cheatTag: {
    padding: '6px 12px',
    backgroundColor: 'rgba(255, 68, 68, 0.2)',
    border: '1px solid #ff4444',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#ff4444',
  },
  noCheat: {
    color: '#555',
    fontStyle: 'italic',
    fontSize: '13px',
  },
  statsPanel: {
    backgroundColor: '#12121a',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '16px',
  },
  statRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  statLabel: {
    width: '80px',
    fontSize: '14px',
  },
  barContainer: {
    flex: 1,
    height: '20px',
    backgroundColor: '#222',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.3s ease',
  },
  healthBar: {
    backgroundColor: '#44ff44',
  },
  ammoBar: {
    backgroundColor: '#ffaa44',
  },
  energyBar: {
    backgroundColor: '#44aaff',
  },
  statValue: {
    width: '80px',
    textAlign: 'right',
    fontSize: '14px',
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  currency: {
    color: '#ffdd44',
    fontSize: '18px',
  },
  actionsPanel: {
    backgroundColor: '#12121a',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '16px',
  },
  buttonGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  },
  actionBtn: {
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: '600',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  damageBtn: {
    backgroundColor: '#ff4444',
    color: 'white',
  },
  shootBtn: {
    backgroundColor: '#ff8844',
    color: 'white',
  },
  purchaseBtn: {
    backgroundColor: '#44aaff',
    color: 'white',
  },
  resetBtn: {
    backgroundColor: '#333',
    color: '#aaa',
  },
  itemsPanel: {
    backgroundColor: '#12121a',
    border: '1px solid #333',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '24px',
  },
  itemGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  },
  item: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px',
    borderRadius: '8px',
    transition: 'all 0.3s',
  },
  itemLocked: {
    backgroundColor: '#1a1a1a',
    opacity: 0.6,
  },
  itemUnlocked: {
    backgroundColor: 'rgba(68, 255, 68, 0.1)',
    border: '1px solid #44ff44',
  },
  itemIcon: {
    fontSize: '20px',
  },
  itemName: {
    fontSize: '13px',
    fontWeight: '500',
  },
  secretBadge: {
    position: 'absolute',
    top: '4px',
    right: '4px',
    fontSize: '8px',
    padding: '2px 4px',
    backgroundColor: '#ff44ff',
    borderRadius: '4px',
    fontWeight: 'bold',
  },
  lockIcon: {
    marginLeft: 'auto',
    fontSize: '14px',
  },
  unlockIcon: {
    marginLeft: 'auto',
    fontSize: '14px',
    color: '#44ff44',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    fontSize: '12px',
    color: '#444',
    fontStyle: 'italic',
  },
};
