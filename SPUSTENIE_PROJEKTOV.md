# 🚀 Ako Spúšťať Projekty - Kompletný Návod

## 📋 Rýchly Prehľad - Spustenie Projekto

Tento dokument obsahuje presné príkazy, ako spúšťať projekty v rôznych technológiách.

---

## 🔵 Node.js / TypeScript Projekty

### React Projekty (Vite)
```bash
cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run dev             # Spustenie development servera
# Server beží zvyčajne na http://localhost:5173
```

### Next.js Projekty
```bash
cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run dev             # Spustenie development servera
# Server beží zvyčajne na http://localhost:3000
```

### NestJS Projekty
```bash
cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run start:dev       # Spustenie development servera
# Server beží zvyčajne na http://localhost:3000
```

### Electron Projekty
```bash
cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm start               # Spustenie Electron aplikácie
# Alebo pre development s hot reload:
npm run dev
```

### Express.js Projekty
```bash
cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm start               # Alebo
node server.js          # Alebo
npm run dev             # S nodemon
# Server beží na porte definovanom v kóde
```

### Obecné Node.js Projekty
```bash
cd cesta-k-projektu
npm install              # Prvýkrát
npm start               # Spustenie
# Alebo pozri package.json -> scripts
```

---

## 🟣 PHP Projekty

### Laravel Projekty
```bash
cd cesta-k-projektu
composer install        # Prvýkrát - nainštalovať závislosti
cp .env.example .env    # Vytvoriť .env súbor (ak neexistuje)
php artisan key:generate # Vygenerovať aplikáčný kľúč
php artisan migrate     # Spustiť migrácie databázy (ak treba)
php artisan serve       # Spustenie development servera
# Server beží na http://localhost:8000
```

### Symfony Projekty
```bash
cd cesta-k-projektu
composer install        # Prvýkrát - nainštalovať závislosti
symfony server:start   # Spustenie Symfony development servera
# Alebo:
php -S localhost:8000 -t public
```

### PrestaShop
```bash
cd cesta-k-projektu
# PrestaShop má vlastný web server
# Spusti ho cez nginx alebo Apache
# Alebo použij Symfony server:
symfony server:start
```

### Obecné PHP Projekty
```bash
cd cesta-k-projektu
composer install        # Prvýkrát
php -S localhost:8000   # Built-in PHP server
```

---

## 🟢 Python Projekty

### Django Projekty
```bash
cd cesta-k-projektu
# Vytvoriť virtual environment (prvýkrát):
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# alebo cez Poetry:
poetry install
poetry shell

# Spustenie:
python manage.py migrate  # Spustiť migrácie (prvýkrát)
python manage.py createsuperuser  # Vytvoriť admin užívateľa (prvýkrát)
python manage.py runserver  # Spustenie development servera
# Server beží na http://localhost:8000
```

### FastAPI Projekty
```bash
cd cesta-k-projektu
# Vytvoriť virtual environment (prvýkrát):
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Spustenie:
uvicorn main:app --reload
# Alebo:
fastapi dev main.py
# Server beží na http://localhost:8000
```

### Flask Projekty
```bash
cd cesta-k-projektu
# Vytvoriť virtual environment (prvýkrát):
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Spustenie:
flask run
# Alebo:
python app.py
# Server beží na http://localhost:5000
```

### Python Projekty s Poetry
```bash
cd cesta-k-projektu
poetry install          # Prvýkrát - nainštalovať závislosti
poetry shell            # Aktivovať virtual environment
poetry run python main.py  # Spustiť skript
```

### Python Projekty s Pipenv
```bash
cd cesta-k-projektu
pipenv install          # Prvýkrát - nainštalovať závislosti
pipenv shell            # Aktivovať virtual environment
pipenv run python main.py  # Spustiť skript
```

---

## 🔴 Java Projekty

### Spring Boot Projekty (Maven)
```bash
cd cesta-k-projektu
mvn clean install       # Prvýkrát - build projektu
mvn spring-boot:run    # Spustenie Spring Boot aplikácie
# Alebo po build:
java -jar target/nazov-projektu.jar
# Server beží na porte definovanom v application.properties
```

### Spring Boot Projekty (Gradle)
```bash
cd cesta-k-projektu
./gradlew build         # Prvýkrát - build projektu
./gradlew bootRun       # Spustenie Spring Boot aplikácie
# Alebo po build:
java -jar build/libs/nazov-projektu.jar
```

### Obecné Java Projekty
```bash
cd cesta-k-projektu
# S Maven:
mvn clean compile
mvn exec:java -Dexec.mainClass="com.example.Main"

# S Gradle:
./gradlew build
./gradlew run
```

---

## 🔷 Go Projekty

```bash
cd cesta-k-projektu
go mod download         # Prvýkrát - stiahnuť závislosti
go run main.go         # Spustenie
# Alebo build a spustenie:
go build
./nazov-projektu
```

---

## 🦀 Rust Projekty

```bash
cd cesta-k-projektu
cargo build            # Prvýkrát - build projektu
cargo run              # Spustenie
# Alebo priamo:
cargo run --release    # Release verzia
```

---

## 🐳 Docker Projekty

### Docker Compose
```bash
cd cesta-k-projektu
docker-compose up      # Spustenie všetkých služieb
docker-compose up -d   # Spustenie na pozadí (daemon)
docker-compose down    # Zastavenie a odstránenie kontajnerov
docker-compose logs    # Zobraziť logy
docker-compose ps      # Zobraziť bežiace kontajnery
```

### Docker
```bash
docker build -t nazov-obrazu .
docker run -p 8080:8080 nazov-obrazu
```

---

## 🗄️ Databázy - Spustenie Služieb

### PostgreSQL
```bash
# Spustenie služby:
brew services start postgresql@16

# Pripojenie:
psql postgres

# Zastavenie:
brew services stop postgresql@16

# Stav:
brew services list
```

### MySQL
```bash
# Spustenie služby:
brew services start mysql

# Pripojenie:
mysql -u root

# Zastavenie:
brew services stop mysql
```

### Redis
```bash
# Spustenie služby:
brew services start redis

# Pripojenie:
redis-cli

# Zastavenie:
brew services stop redis
```

---

## 🌐 Web Servery

### nginx
```bash
# Spustenie:
brew services start nginx

# Zastavenie:
brew services stop nginx

# Restart:
brew services restart nginx

# Test konfigurácie:
nginx -t

# Config súbor:
# /opt/homebrew/etc/nginx/nginx.conf
# Root: /opt/homebrew/var/www
```

---

## 📦 PM2 - Process Manager pre Node.js

### Spustenie aplikácie s PM2
```bash
cd cesta-k-projektu
npm install
pm2 start app.js       # Spustenie aplikácie
pm2 start npm --name "my-app" -- start  # Pre npm start
pm2 list               # Zobraziť všetky bežiace procesy
pm2 logs               # Zobraziť logy
pm2 stop all           # Zastaviť všetky procesy
pm2 restart all        # Restartovať všetky procesy
pm2 delete all         # Odstrániť všetky procesy
pm2 save               # Uložiť aktuálnu konfiguráciu
pm2 startup            # Auto-start pri bootovaní systému
```

---

## 🎯 Váš Workspace - Konkrétne Projekty

### NeoServer
```bash
cd ~/NeoServer
node neo.js -p 8080    # Spustenie na porte 8080
# Server beží na http://localhost:8080
```

### PrestaShop
```bash
cd ~/Prestashop1-6/PrestaShop-1.6-1.6.1.24
# Potrebuje web server (nginx/Apache)
# Alebo použi Symfony server:
symfony server:start
```

### Elektron Projekt
```bash
cd ~/projekty-pwa/elektron
npm install
npm start              # Spustenie Electron app
# Alebo development:
npm run dev
```

### Next.js Projekty v projekty-pwa
```bash
cd ~/projekty-pwa/app-viandmooo-main
npm install
npm run dev            # Development server
npm run build          # Build pre produkciu
npm start              # Production server (po build)
```

---

## 🔍 Tipy a Triky

### 1. Zistiť, aký typ projektu máš
```bash
# V projekte pozri súbory:
ls -la

# Ak vidíš:
# - package.json -> Node.js projekt
# - composer.json -> PHP projekt
# - requirements.txt alebo pyproject.toml -> Python projekt
# - pom.xml -> Java Maven projekt
# - build.gradle -> Java Gradle projekt
# - go.mod -> Go projekt
# - Cargo.toml -> Rust projekt
# - docker-compose.yml -> Docker projekt
```

### 2. Čítaj package.json / pom.xml / build.gradle
```bash
# Node.js:
cat package.json | grep -A 10 '"scripts"'

# PHP:
cat composer.json

# Java Maven:
cat pom.xml

# Java Gradle:
cat build.gradle
```

### 3. Kontrola, či služby bežia
```bash
# Databázy:
brew services list

# Docker:
docker ps

# PM2:
pm2 list

# Porty:
lsof -i :8080          # Čo beží na porte 8080
lsof -i :3000          # Čo beží na porte 3000
```

### 4. Riešenie problémov
```bash
# Ak port už je obsadený:
lsof -i :PORT          # Nájdi proces
kill -9 PID            # Zabij proces

# Ak chýbajú závislosti:
# Node.js:
rm -rf node_modules package-lock.json
npm install

# PHP:
rm -rf vendor composer.lock
composer install

# Python:
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

## 📝 Šablóna - Prvýkrát Spustenie Projektu

```bash
# 1. Prejdi do projektu
cd cesta-k-projektu

# 2. Zisti typ projektu
ls -la

# 3. Nainštaluj závislosti
# Node.js:
npm install
# PHP:
composer install
# Python:
poetry install  # alebo pip install -r requirements.txt
# Java:
mvn install     # alebo ./gradlew build

# 4. Nastav konfiguráciu (ak treba)
# Kopíruj .env.example na .env a uprav

# 5. Spusti migrácie (ak treba databáza)
# Laravel: php artisan migrate
# Django: python manage.py migrate
# atď.

# 6. Spusti projekt
# Pozri príklady vyššie podľa typu projektu

# 7. Otvor v prehliadači
# Node.js zvyčajne: http://localhost:3000 alebo :5173
# PHP zvyčajne: http://localhost:8000
# Django: http://localhost:8000
```

---

## ✅ Checklist pred Spustením

- [ ] Projekty sú v správnom adresári
- [ ] Závislosti sú nainštalované (`npm install`, `composer install`, atď.)
- [ ] `.env` súbor je nastavený (ak treba)
- [ ] Databáza beží (ak projekt ju používa)
- [ ] Port nie je obsadený iným procesom
- [ ] Virtual environment je aktivovaný (Python projekty)

---

**Šťastný coding! 🚀**

