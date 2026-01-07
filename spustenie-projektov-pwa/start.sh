#!/bin/bash

echo "🚀 Spúšťanie PWA aplikácie..."
echo ""

cd "$(dirname "$0")"

# Skontroluj, či port 8080 je voľný
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  Port 8080 je už obsadený!"
    echo "Použi iný port alebo zastav existujúci proces."
    exit 1
fi

# Skús použiť rôzne serveri
if command -v python3 &> /dev/null; then
    echo "✅ Používam Python HTTP server"
    echo "📱 Otvor v prehliadači: http://localhost:8080"
    echo ""
    python3 -m http.server 8080
elif command -v php &> /dev/null; then
    echo "✅ Používam PHP server"
    echo "📱 Otvor v prehliadači: http://localhost:8080"
    echo ""
    php -S localhost:8080
elif command -v node &> /dev/null; then
    echo "✅ Používam Node.js http-server"
    echo "📱 Otvor v prehliadači: http://localhost:8080"
    echo ""
    npx http-server -p 8080
else
    echo "❌ Žiadny dostupný HTTP server!"
    echo "Nainštaluj Python, PHP alebo Node.js"
    exit 1
fi

