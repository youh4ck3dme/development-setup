# 🚀 Frontend Development Setup - Kompletný Prehľad

## ✅ Nainštalované Nástroje

### 📦 Package Manažéry
- **npm:** 11.6.2 ✅
- **yarn:** 1.22.22 ✅ (globálne nainštalovaný)
- **pnpm:** 10.27.0 ✅ (už bol nainštalovaný)
- **npx:** 11.6.2 ✅

### 🔷 TypeScript
- **TypeScript:** 5.9.3 ✅ (globálne nainštalovaný)
- **Použitie:** `tsc --version`
- **Kompilácia:** `tsc` alebo `tsc -w` (watch mode)

### ⚛️ React
- **React:** Dostupné cez projekty
- **create-react-app:** ✅ (deprecated, ale nainštalovaný)
- **Vite + React:** ✅ (používané v projektoch)
- **Poznámka:** Pre nové projekty odporúčame použiť `npx create-react-app` alebo lepšie `npm create vite@latest`

### 🅰️ Angular
- **Angular CLI:** ✅ (globálne nainštalovaný)
- **Použitie:** `ng version`
- **Vytvorenie projektu:** `ng new project-name`
- **Development server:** `ng serve`
- **Build:** `ng build`

### ⚡ Next.js
- **Next.js:** 14.2.35 (v projektoch)
- **create-next-app:** ✅ (globálne nainštalovaný)
- **Použitie:** `npx create-next-app@latest`
- **Development:** `npm run dev`
- **Build:** `npm run build`
- **Production:** `npm start`

### 🖥️ Electron
- **Electron:** 39.2.7 (v projektoch)
- **Electron Forge:** ✅ (používané v projektoch)
- **Poznámka:** Electron sa inštaluje lokálne v projektoch, nie globálne

### 🛠️ Build Tools
- **Xcode Command Line Tools:** ✅ Nainštalované
- **make:** GNU Make 3.81 ✅
- **g++:** Apple clang 17.0.0 ✅
- **Python 3:** 3.9.6 ✅

## 📋 Čo je Potrebné Pre Rôzne Projekty

### React Projekty
```bash
# Vytvorenie nového React projektu (Vite - odporúčané)
npm create vite@latest my-react-app -- --template react-ts

# Alebo klasický create-react-app
npx create-react-app my-react-app

# Inštalácia závislostí
cd my-react-app
npm install
# alebo
yarn install
# alebo
pnpm install

# Spustenie development servera
npm run dev
# alebo
yarn dev
```

**Potrebné balíčky:**
- ✅ Node.js (v25.2.1)
- ✅ npm/yarn/pnpm
- ✅ TypeScript (voliteľne, ale odporúčané)

### Angular Projekty
```bash
# Vytvorenie nového Angular projektu
ng new my-angular-app

# Spustenie development servera
cd my-angular-app
ng serve

# Build pre produkciu
ng build --prod
```

**Potrebné balíčky:**
- ✅ Node.js
- ✅ Angular CLI (nainštalovaný)
- ✅ TypeScript (súčasť Angular CLI)

### Next.js Projekty
```bash
# Vytvorenie nového Next.js projektu
npx create-next-app@latest my-next-app

# Alebo s TypeScript
npx create-next-app@latest my-next-app --typescript

# Spustenie development servera
cd my-next-app
npm run dev

# Build
npm run build

# Production server
npm start
```

**Potrebné balíčky:**
- ✅ Node.js
- ✅ npm/yarn/pnpm
- ✅ TypeScript (voliteľne, ale odporúčané)

### Electron Projekty
```bash
# Vytvorenie nového Electron projektu
npx create-electron-app my-electron-app

# Alebo s Electron Forge
npx create-electron-app@latest my-electron-app -- --template=webpack

# V existujúcom projekte
cd my-electron-app
npm install

# Spustenie
npm start

# Build pre distribúciu
npm run make
```

**Potrebné balíčky:**
- ✅ Node.js
- ✅ npm/yarn/pnpm
- ✅ TypeScript (voliteľne)
- ✅ Build tools (Xcode Command Line Tools) ✅

### TypeScript Projekty
```bash
# Inicializácia TypeScript projektu
tsc --init

# Kompilácia
tsc

# Watch mode
tsc -w

# S Node.js
npm install --save-dev typescript @types/node
```

**Potrebné balíčky:**
- ✅ TypeScript (globálne nainštalovaný)
- ✅ Node.js

## 🔍 Váš Aktuálny Workspace

### Nájdené Projekty:

1. **Elektron** (`~/projekty-pwa/elektron`)
   - Electron + React + TypeScript + Vite
   - ✅ Všetky závislosti nainštalované

2. **Next.js Projekty:**
   - `app-viandmooo-main` - Next.js 14.2.35 + TypeScript
   - `VoIP-Asterisk-WebRTC` - Next.js + TypeScript
   - `deploy_tmp` - Next.js
   - ✅ Všetky závislosti nainštalované

3. **Vite + React Projekty:**
   - `booking` - Vite + React + TypeScript
   - ✅ Všetky závislosti nainštalované

4. **Angular Projekty:**
   - `papiHAIRangluar2026` - Angular projekt
   - ✅ Závislosti nainštalované

## 🎯 Rýchle Príkazy

### TypeScript
```bash
tsc --version          # Verzia TypeScript
tsc                    # Kompilácia
tsc -w                 # Watch mode
```

### Angular
```bash
ng version             # Verzia Angular CLI
ng new app-name         # Nový projekt
ng serve               # Development server
ng build               # Build
ng generate component  # Generovanie komponentov
```

### React
```bash
npm create vite@latest  # Nový Vite projekt
npx create-react-app    # Nový CRA projekt (deprecated)
```

### Next.js
```bash
npx create-next-app@latest  # Nový Next.js projekt
npm run dev                  # Development server
npm run build                # Build
```

### Electron
```bash
npm start              # Spustenie Electron app
npm run make           # Build distribúcie
```

## 📦 Voliteľné Nástroje (Nie Sú Nainštalované)

Tieto nástroje nie sú nevyhnutné, ale môžu byť užitočné:

- **Watchman:** Pre React Native (voliteľné)
- **Bun:** Alternatíva k npm/yarn (voliteľné)
- **Rust:** Pre niektoré native moduly (voliteľné)
- **SWC:** Next.js ho používa automaticky lokálne (nie je potrebné globálne)

## ✅ Overenie Inštalácie

Spustite tento príkaz pre overenie všetkého:

```bash
echo "=== VERIFIKÁCIA ===" && \
tsc --version && echo "TypeScript ✅" && \
ng version | head -1 && echo "Angular CLI ✅" && \
yarn --version && echo "Yarn ✅" && \
node -v && echo "Node.js ✅" && \
npm -v && echo "npm ✅" && \
pnpm -v && echo "pnpm ✅"
```

## 🎉 Všetko Je Pripravené!

Váš workspace je kompletne pripravený pre:
- ✅ React vývoj (Vite, CRA)
- ✅ Angular vývoj
- ✅ Next.js vývoj
- ✅ Electron aplikácie
- ✅ TypeScript projekty
- ✅ Všetky moderné frontend frameworky

---

*Posledná aktualizácia: $(date)*

