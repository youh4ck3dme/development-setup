# Backend Development Setup (Mac + Homebrew)

## Nainštalované (OK)

- **Java (JDK)**: OpenJDK 21 (Homebrew)
- **PHP**: 8.5.x (Homebrew) + Composer
- **Node.js / npm / pnpm**: už nainštalované
- **PostgreSQL**: `postgresql@16` (Homebrew)
- **MySQL**: 9.5 (Homebrew)
- **Redis**: 8.4 (Homebrew)
- **nginx**: 1.29.x (Homebrew, default port 8080)
- **Python**: 3.12.x (Homebrew) + **pipx**
- **Maven** + **Gradle** (Java backend build tooly)
- **jq** (CLI na JSON)

## PATH (už pridané do `~/.zshrc`)

- PostgreSQL: `/opt/homebrew/opt/postgresql@16/bin`
- Python 3.12 (unversioned symlinky): `/opt/homebrew/opt/python@3.12/libexec/bin`
- pipx binárky: `~/.local/bin`

Po otvorení nového terminálu by mali fungovať príkazy: `psql`, `mysql`, `redis-cli`, `nginx`, `python3`, `pip`, `pipx`, `mvn`, `gradle`.

## Spustenie služieb (voliteľné)

Ak chceš, aby DB bežali na pozadí a štartovali po prihlásení:

```bash
brew services start postgresql@16
brew services start mysql
brew services start redis
brew services start nginx
```

Zastavenie:

```bash
brew services stop postgresql@16
brew services stop mysql
brew services stop redis
brew services stop nginx
```

Stav:

```bash
brew services list
```

## Rýchla verifikácia (copy/paste)

```bash
psql --version
mysql --version
redis-cli --version
nginx -v
python3 --version
pip --version
pipx --version
mvn -v | head -2
gradle -v | head -3
```

## Poznámky

- **PostgreSQL** je nainštalovaný ako `postgresql@16` (keg-only), preto je pridaný do PATH v `~/.zshrc`.
- **MySQL** je po inštalácii bez root hesla; zabezpečenie spravíš cez:

```bash
mysql_secure_installation
```


