# 📦 Súhrn inštalácie a konfigurácie

## ✅ Nainštalované balíčky

### Java Development Kit (JDK)
- **Verzia:** OpenJDK 21.0.9
- **Cesta:** `/opt/homebrew/opt/openjdk@21`
- **PATH:** Pridané do `~/.zshrc`
- **JAVA_HOME:** Nastavené v `~/.zshrc`
- ✅ Java a javac fungujú správne

### PHP
- **Verzia:** PHP 8.5.1
- **Cesta:** `/opt/homebrew/opt/php`
- **PATH:** Pridané do `~/.zshrc`
- **PHP Extensions (nainštalované):**
  - ✅ PDO (pre databázy)
  - ✅ MySQLi (pre MySQL)
  - ✅ MBString (pre multibyte stringy)
  - ✅ GD (pre prácu s obrázkami)
  - ✅ cURL (pre HTTP požiadavky)
  - ✅ ZIP (pre prácu so ZIP súbormi)
  - ✅ XML, XMLReader, XMLWriter
  - ✅ JSON

### Composer (PHP Package Manager)
- **Verzia:** 2.9.3
- **Cesta:** `/opt/homebrew/bin/composer`
- ✅ Funguje správne

### Node.js a npm
- **Node.js verzia:** v25.2.1
- **npm verzia:** 11.6.2
- ✅ Už boli nainštalované

### Ďalšie nástroje (už nainštalované)
- ✅ Git 2.50.1
- ✅ Python 3.9.6
- ✅ Docker 29.1.3
- ✅ Homebrew 5.0.8

## 🔧 Opravené projekty

### NeoServer
- ✅ Opravená kompatibilita s chalk balíčkom
- ✅ Nainštalované všetky závislosti
- ✅ Projekt funguje správne

### PrestaShop 1.6
- ⚠️ Poznámka: Stará verzia PrestaShop (1.6.1.24) používa staré PHPUnit, ktoré nie je kompatibilné s PHP 8.5
- ✅ PHP a všetky potrebné rozšírenia sú nainštalované
- ✅ Composer je pripravený na použitie

## 📝 Konfigurácia

### ~/.zshrc
Súbor `~/.zshrc` bol aktualizovaný s nasledujúcimi nastaveniami:
```bash
# Java Development Kit (JDK)
export PATH="/opt/homebrew/opt/openjdk@21/bin:$PATH"
export JAVA_HOME="/opt/homebrew/opt/openjdk@21"

# PHP
export PATH="/opt/homebrew/opt/php/bin:$PATH"
export PATH="/opt/homebrew/opt/php/sbin:$PATH"
```

**Dôležité:** Po otvorení nového terminálu sa tieto nastavenia automaticky načítajú.

## 🚀 Ako používať

### Java
```bash
java -version
javac -version
```

### PHP
```bash
php -v
php -m  # zoznam nainštalovaných rozšírení
```

### Composer
```bash
composer --version
composer install  # v PHP projektoch
```

### NeoServer
```bash
cd ~/NeoServer
node neo.js -p 8080
```

## 📍 Cesty k nainštalovaným balíčkom

- **JDK:** `/opt/homebrew/opt/openjdk@21`
- **PHP:** `/opt/homebrew/opt/php`
- **Composer:** `/opt/homebrew/bin/composer`
- **Node.js:** `/opt/homebrew/bin/node`
- **npm:** `/opt/homebrew/bin/npm`

## ✨ Všetko je pripravené!

Všetky hlavné nástroje sú nainštalované a nakonfigurované. Workspace je pripravený na vývoj.

---

*Vytvorené: $(date)*

