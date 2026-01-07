# 🚀 Spustenie Projektov - PWA Aplikácia

Jednoduchá Progressive Web App (PWA) na zobrazenie návodov na spúšťanie projektov v rôznych technológiách.

## 📋 Čo to je?

Táto PWA aplikácia obsahuje:
- ✅ Kompletný návod na spúšťanie projektov
- ✅ Vyhľadávanie príkazov
- ✅ Filtrovanie podľa technológie
- ✅ Kopírovanie príkazov do schránky
- ✅ Offline funkcionalita (PWA)
- ✅ Responzívny dizajn

## 🚀 Spustenie

### Jednoduchý spôsob (HTTP server)

```bash
cd /Users/youh4ck3dme/spustenie-projektov-pwa

# Použi Python HTTP server:
python3 -m http.server 8080

# Alebo PHP server:
php -S localhost:8080

# Alebo Node.js (ak máš http-server):
npx http-server -p 8080
```

Potom otvor v prehliadači: http://localhost:8080

### S Node.js projektom

```bash
cd /Users/youh4ck3dme/spustenie-projektov-pwa
npm install -g http-server
http-server -p 8080
```

## 📱 Inštalácia ako PWA

1. Otvor aplikáciu v prehliadači
2. V Chrome/Edge: Klikni na ikonu v adresári → "Nainštalovať"
3. V Safari: Share → "Na domovskú obrazovku"

## 🎨 Funkcie

- **Vyhľadávanie:** Nájdite príkazy podľa názvu alebo obsahu
- **Filtrovanie:** Filtrujte podľa technológie (Node.js, PHP, Python, atď.)
- **Kopírovanie:** Kliknite na tlačidlo "📋 Kopírovať" pri každom príkaze
- **Offline:** Funguje aj bez internetového pripojenia (po prvom načítaní)

## 📁 Štruktúra Projektu

```
spustenie-projektov-pwa/
├── index.html          # Hlavný HTML súbor
├── styles.css          # Styling
├── app.js              # JavaScript logika a dáta
├── manifest.json       # PWA manifest
├── sw.js              # Service Worker (offline support)
└── README.md          # Tento súbor
```

## 🔧 Customizácia

Môžeš upraviť:
- **Dáta:** Uprav `app.js` → objekt `techData`
- **Styly:** Uprav `styles.css`
- **Farby:** Zmeň CSS premenné v `:root`

## 📝 Poznámky

- Pre plnú PWA funkcionalitu je potrebné HTTPS (alebo localhost)
- Service Worker sa registruje automaticky
- Offline cache sa vytvára pri prvom načítaní

## 🎯 Ďalšie Vylepšenia (Voliteľné)

Môžeš pridať:
- Icons (icon-192.png, icon-512.png) pre PWA
- Viac technológií do `techData`
- Dark/Light mode toggle
- Export do PDF
- Print functionality

---

**Šťastné používanie! 🚀**

