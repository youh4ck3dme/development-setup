// Data z markdown súboru
const techData = {
    nodejs: [
        {
            title: "React Projekty (Vite)",
            code: `cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run dev             # Spustenie development servera
# Server beží zvyčajne na http://localhost:5173`
        },
        {
            title: "Next.js Projekty",
            code: `cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run dev             # Spustenie development servera
# Server beží zvyčajne na http://localhost:3000`
        },
        {
            title: "NestJS Projekty",
            code: `cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm run start:dev       # Spustenie development servera
# Server beží zvyčajne na http://localhost:3000`
        },
        {
            title: "Electron Projekty",
            code: `cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm start               # Spustenie Electron aplikácie
# Alebo pre development s hot reload:
npm run dev`
        },
        {
            title: "Express.js Projekty",
            code: `cd cesta-k-projektu
npm install              # Prvýkrát - nainštalovať závislosti
npm start               # Alebo
node server.js          # Alebo
npm run dev             # S nodemon`
        }
    ],
    php: [
        {
            title: "Laravel Projekty",
            code: `cd cesta-k-projektu
composer install        # Prvýkrát - nainštalovať závislosti
cp .env.example .env    # Vytvoriť .env súbor (ak neexistuje)
php artisan key:generate # Vygenerovať aplikáčný kľúč
php artisan migrate     # Spustiť migrácie databázy (ak treba)
php artisan serve       # Spustenie development servera
# Server beží na http://localhost:8000`
        },
        {
            title: "Symfony Projekty",
            code: `cd cesta-k-projektu
composer install        # Prvýkrát - nainštalovať závislosti
symfony server:start   # Spustenie Symfony development servera
# Alebo:
php -S localhost:8000 -t public`
        },
        {
            title: "Obecné PHP Projekty",
            code: `cd cesta-k-projektu
composer install        # Prvýkrát
php -S localhost:8000   # Built-in PHP server`
        }
    ],
    python: [
        {
            title: "Django Projekty",
            code: `cd cesta-k-projektu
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
# Server beží na http://localhost:8000`
        },
        {
            title: "FastAPI Projekty",
            code: `cd cesta-k-projektu
# Vytvoriť virtual environment (prvýkrát):
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Spustenie:
uvicorn main:app --reload
# Alebo:
fastapi dev main.py
# Server beží na http://localhost:8000`
        },
        {
            title: "Flask Projekty",
            code: `cd cesta-k-projektu
# Vytvoriť virtual environment (prvýkrát):
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Spustenie:
flask run
# Alebo:
python app.py
# Server beží na http://localhost:5000`
        }
    ],
    java: [
        {
            title: "Spring Boot (Maven)",
            code: `cd cesta-k-projektu
mvn clean install       # Prvýkrát - build projektu
mvn spring-boot:run    # Spustenie Spring Boot aplikácie
# Alebo po build:
java -jar target/nazov-projektu.jar`
        },
        {
            title: "Spring Boot (Gradle)",
            code: `cd cesta-k-projektu
./gradlew build         # Prvýkrát - build projektu
./gradlew bootRun       # Spustenie Spring Boot aplikácie
# Alebo po build:
java -jar build/libs/nazov-projektu.jar`
        }
    ],
    other: [
        {
            title: "Go Projekty",
            code: `cd cesta-k-projektu
go mod download         # Prvýkrát - stiahnuť závislosti
go run main.go         # Spustenie
# Alebo build a spustenie:
go build
./nazov-projektu`
        },
        {
            title: "Rust Projekty",
            code: `cd cesta-k-projektu
cargo build            # Prvýkrát - build projektu
cargo run              # Spustenie
# Alebo priamo:
cargo run --release    # Release verzia`
        },
        {
            title: "Docker Compose",
            code: `cd cesta-k-projektu
docker-compose up      # Spustenie všetkých služieb
docker-compose up -d   # Spustenie na pozadí (daemon)
docker-compose down    # Zastavenie a odstránenie kontajnerov
docker-compose logs    # Zobraziť logy
docker-compose ps      # Zobraziť bežiace kontajnery`
        }
    ],
    database: [
        {
            title: "PostgreSQL",
            code: `# Spustenie služby:
brew services start postgresql@16

# Pripojenie:
psql postgres

# Zastavenie:
brew services stop postgresql@16

# Stav:
brew services list`
        },
        {
            title: "MySQL",
            code: `# Spustenie služby:
brew services start mysql

# Pripojenie:
mysql -u root

# Zastavenie:
brew services stop mysql`
        },
        {
            title: "Redis",
            code: `# Spustenie služby:
brew services start redis

# Pripojenie:
redis-cli

# Zastavenie:
brew services stop redis`
        }
    ]
};

let currentCategory = 'all';
let searchQuery = '';

// Renderovanie obsahu
function renderContent() {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';

    const categories = currentCategory === 'all' 
        ? Object.keys(techData) 
        : [currentCategory];

    categories.forEach(category => {
        if (!techData[category]) return;

        const section = document.createElement('div');
        section.className = 'tech-section';
        section.dataset.category = category;

        const categoryNames = {
            nodejs: '🔵 Node.js / TypeScript',
            php: '🟣 PHP',
            python: '🟢 Python',
            java: '🔴 Java',
            other: '🟡 Ostatné',
            database: '🗄️ Databázy'
        };

        section.innerHTML = `<h2>${categoryNames[category] || category}</h2>`;

        techData[category].forEach(item => {
            if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) 
                && !item.code.toLowerCase().includes(searchQuery.toLowerCase())) {
                return;
            }

            const itemDiv = document.createElement('div');
            itemDiv.className = 'tech-item';
            itemDiv.innerHTML = `
                <h3>${item.title}</h3>
                <div class="code-block">
                    <button class="copy-btn" onclick="copyToClipboard(this)">📋 Kopírovať</button>
                    <code>${escapeHtml(item.code)}</code>
                </div>
            `;
            section.appendChild(itemDiv);
        });

        if (section.children.length > 1) {
            contentDiv.appendChild(section);
        }
    });

    if (contentDiv.innerHTML === '') {
        contentDiv.innerHTML = '<div class="info-box">Žiadne výsledky nenájdené.</div>';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Kopírovanie do schránky
function copyToClipboard(btn) {
    const codeBlock = btn.nextElementSibling;
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.textContent;
        btn.textContent = '✅ Skopírované!';
        btn.style.background = '#10b981';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    });
}

// Event listenery
document.addEventListener('DOMContentLoaded', () => {
    // Kategórie
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderContent();
        });
    });

    // Vyhľadávanie
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderContent();
    });

    // Offline detection
    window.addEventListener('online', () => {
        document.getElementById('offlineMessage').classList.remove('show');
    });

    window.addEventListener('offline', () => {
        document.getElementById('offlineMessage').classList.add('show');
    });

    // Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => {
            console.log('Service Worker registration failed:', err);
        });
    }

    renderContent();
});

