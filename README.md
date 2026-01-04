# 🎮 IDKFA Cheat Menu

[![React](https://img.shields.io/badge/React-16.8+-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](https://github.com/MushroomFleet/cheatmenu-JSX/pulls)

A hidden debug/cheat menu React component inspired by id Software's legendary DOOM cheat codes. Type **IDKFA** to reveal a sleek debug panel with toggleable game cheats.

<p align="center">
  <img src="https://img.shields.io/badge/IDKFA-Keys%2C%20Firearms%2C%20Ammo-red?style=for-the-badge&labelColor=black" alt="IDKFA Badge" />
</p>

---

## ✨ Features

- 🔐 **Hidden Activation** — Type `I-D-K-F-A` within 1.5 seconds to reveal the debug toggle
- 🎯 **Classic DOOM Tribute** — Red screen flash on activation, just like the original
- 🛡️ **God Mode** — Invulnerability to all damage
- ♾️ **Infinite Ammo/Energy** — Unlimited ammunition and energy resources
- 💰 **Infinite Currency** — Unlimited shop/in-game currency
- 🔓 **Unlock All Items** — Access all items including secrets
- 📱 **Responsive Design** — Works on desktop and mobile
- 🎨 **Dark Theme UI** — Sleek, game-friendly aesthetic
- ⚡ **Zero Dependencies** — Pure React with hooks

---

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/MushroomFleet/cheatmenu-JSX.git

# Copy the component to your project
cp cheatmenu-JSX/IDKFA-cheatmenu.jsx your-project/src/components/
```

### Basic Usage

```jsx
import IDKFACheatMenu from './components/IDKFA-cheatmenu';

function App() {
  const handleCheatChange = (cheats) => {
    // cheats = { godMode, infiniteAmmo, infiniteCurrency, unlockAll }
    console.log('Active cheats:', cheats);
  };

  return (
    <div>
      <IDKFACheatMenu onCheatChange={handleCheatChange} />
      {/* Your game content */}
    </div>
  );
}
```

### Activate the Menu

1. Focus on your application (click anywhere on the page)
2. Type **I → D → K → F → A** within 1.5 seconds
3. A gear icon appears in the top-right corner
4. Click to open the cheat panel

---

## 📁 Repository Structure

```
cheatmenu-JSX/
├── IDKFA-cheatmenu.jsx      # Main component (copy this to your project)
├── demo.html                 # Interactive demo - open in browser
├── cheatmenu-integration.md  # Comprehensive integration guide
├── App.jsx                   # Example React app implementation
└── README.md                 # You are here
```

---

## 🎯 Live Demo

Open `demo.html` in your browser for an interactive preview featuring:

- Simulated player stats (health, armor, ammo, energy)
- Combat actions (take damage, shoot, use abilities)
- Weapon arsenal with locked/secret items
- In-game shop with currency system
- Real-time combat log

> **Try it:** Open the demo and type `IDKFA` to reveal the cheat menu. Toggle cheats and see them affect the game systems in real-time.

---

## 📖 Integration Guide

For detailed integration instructions, see **[cheatmenu-integration.md](cheatmenu-integration.md)**, which covers:

- 🔍 **Codebase Analysis** — How to identify integration points in your project
- 🔌 **State Management** — Examples for Context API, Redux, and local state
- ⚙️ **Wiring Cheats** — Implementation patterns for each cheat type
- 🎨 **Customization** — Adding custom cheats, changing the activation sequence
- 🔒 **Security** — Considerations for single-player vs multiplayer games
- 🐛 **Troubleshooting** — Common issues and solutions

---

## 🎮 Cheat Reference

| Cheat | State Key | Effect |
|-------|-----------|--------|
| 🛡️ God Mode | `godMode` | Player takes no damage |
| ♾️ Infinite Ammo | `infiniteAmmo` | Unlimited ammo and energy |
| 💰 Infinite Currency | `infiniteCurrency` | Unlimited money/credits |
| 🔓 Unlock All | `unlockAll` | All items accessible |

---

## 🛠️ Customization

### Add Custom Cheats

```jsx
const [cheats, setCheats] = useState({
  godMode: false,
  infiniteAmmo: false,
  infiniteCurrency: false,
  unlockAll: false,
  // Your custom cheats:
  noClip: false,
  speedBoost: false,
  oneHitKill: false,
});
```

### Change Activation Code

```jsx
// Use IDDQD instead of IDKFA
const CHEAT_SEQUENCE = ['i', 'd', 'd', 'q', 'd'];
const SEQUENCE_TIMEOUT = 2000; // 2 seconds
```

### Dev-Only Mode

```jsx
{process.env.NODE_ENV === 'development' && (
  <IDKFACheatMenu onCheatChange={handleCheatChange} />
)}
```

---

## 🕹️ Why "IDKFA"?

In 1993, id Software released DOOM, which featured memorable cheat codes:

| Code | Effect |
|------|--------|
| **IDKFA** | All **K**eys, **F**irearms, and **A**mmo |
| **IDDQD** | God mode (invulnerability) |
| **IDCLIP** | No-clip (walk through walls) |
| **IDBEHOLD** | Power-up menu |

This component pays tribute to that legacy while providing practical debug functionality for modern React games.

---

## 📋 Requirements

- React 16.8 or higher (requires Hooks)
- Modern browser with ES6+ support

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **id Software** — For creating DOOM and its iconic cheat codes
- **John Carmack & John Romero** — Legends of game development
- The gaming community that kept these codes alive for 30+ years

---

*"He who types IDKFA shall receive all keys, firearms, and ammo."*

---

## 📚 Citation

### Academic Citation

If you use this codebase in your research or project, please cite:

```bibtex
@software{cheatmenu_jsx,
  title = {IDKFA Cheat Menu: A DOOM-inspired hidden debug menu component for React games},
  author = {Drift Johnson},
  year = {2025},
  url = {https://github.com/MushroomFleet/cheatmenu-JSX},
  version = {1.0.0}
}
```

### Donate

[![Ko-Fi](https://cdn.ko-fi.com/cdn/kofi3.png?v=3)](https://ko-fi.com/driftjohnson)
