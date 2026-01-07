# 🌍 Ďalšie Programovacie Prostredia a Technológie

## 🔍 Prehľad Ďalších Technológií, Ktoré Sme Nespomínali

Tento dokument obsahuje zoznam ďalších programovacích jazykov, frameworkov a prostredí, ktoré existujú okrem tých, ktoré sme už nainštalovali a spomínali.

---

## 🔵 Ďalšie JavaScript/TypeScript Runtime

### Deno
- **Popis:** Moderný runtime pre JavaScript a TypeScript, alternatíva k Node.js
- **Inštalácia:**
  ```bash
  brew install deno
  ```
- **Príklady:**
  ```bash
  deno run script.ts
  deno install deno  # Nainštalovať Deno
  ```

### Bun
- **Popis:** Rýchly JavaScript runtime, bundler a package manager
- **Inštalácia:**
  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```
- **Príklady:**
  ```bash
  bun install
  bun run script.js
  bun --version
  ```

---

## 🔴 .NET / C# Ecosystem

### .NET SDK
- **Popis:** Microsoft .NET platforma pre vývoj aplikácií
- **Inštalácia:**
  ```bash
  brew install --cask dotnet
  ```
- **Frameworky:**
  - **ASP.NET Core** - Web framework
  - **Blazor** - Web UI framework
  - **Xamarin** - Mobile development
  - **Entity Framework** - ORM

**Príklady:**
```bash
# Vytvoriť nový projekt
dotnet new webapi -n MyApi
dotnet new mvc -n MyWebApp

# Spustenie
dotnet run

# Build
dotnet build

# Publikovanie
dotnet publish
```

---

## 💎 Ruby Ecosystem

### Ruby
- **Popis:** Interpretovaný programovací jazyk
- **Inštalácia:**
  ```bash
  brew install ruby
  # alebo cez rbenv
  brew install rbenv ruby-build
  ```

### Ruby on Rails
- **Popis:** Web aplikačný framework
- **Inštalácia:**
  ```bash
  gem install rails
  ```
- **Príklady:**
  ```bash
  rails new myapp
  cd myapp
  rails server
  ```

### Sinatra
- **Popis:** Jednoduchý web framework pre Ruby
- **Inštalácia:**
  ```bash
  gem install sinatra
  ```

---

## 🟢 Elixir Ecosystem

### Elixir
- **Popis:** Funkčný programovací jazyk
- **Inštalácia:**
  ```bash
  brew install elixir
  ```

### Phoenix Framework
- **Popis:** Web framework pre Elixir
- **Príklady:**
  ```bash
  mix phx.new myapp
  cd myapp
  mix phx.server
  ```

---

## 🟡 Scala

### Scala
- **Popis:** JVM jazyk, kombinuje OOP a funkcionálne programovanie
- **Inštalácia:**
  ```bash
  brew install scala
  brew install sbt  # Scala Build Tool
  ```
- **Frameworky:**
  - **Play Framework** - Web framework
  - **Akka** - Actor model framework
  - **Spark** - Big data processing

**Príklady:**
```bash
# Vytvoriť projekt
sbt new scala/hello-world.g8
sbt run
```

---

## 🟣 Kotlin

### Kotlin
- **Popis:** Staticky typovaný jazyk pre JVM, Android, a JavaScript
- **Inštalácia:**
  ```bash
  brew install kotlin
  ```
- **Frameworky:**
  - **Ktor** - Web framework
  - **Spring Boot** - Funguje aj s Kotlin

**Príklady:**
```bash
kotlinc script.kt -include-runtime -d script.jar
java -jar script.jar
```

---

## ⚡ Swift (Backend)

### Swift
- **Popis:** Apple programovací jazyk (aj pre backend)
- **Inštalácia:**
  ```bash
  brew install swift
  ```

### Vapor
- **Popis:** Web framework pre Swift
- **Príklady:**
  ```bash
  # Nainštalovať Vapor CLI
  brew install vapor/tap/vapor
  
  # Vytvoriť projekt
  vapor new MyApp
  
  # Spustenie
  vapor run
  ```

---

## 🔷 Haskell

### Haskell
- **Popis:** Čisto funkcionálny programovací jazyk
- **Inštalácia:**
  ```bash
  brew install ghc  # Glasgow Haskell Compiler
  brew install cabal-install  # Package manager
  brew install stack  # Project manager
  ```

### Yesod
- **Popis:** Web framework pre Haskell

---

## 🟠 Lua

### Lua
- **Popis:** Ľahký skriptovací jazyk
- **Inštalácia:**
  ```bash
  brew install lua
  ```
- **Použitie:** Najčastejšie v hrách (World of Warcraft, Roblox)

### OpenResty / Luvit
- **Popis:** Web frameworky pre Lua

---

## 🟢 Crystal

### Crystal
- **Popis:** Jazyk podobný Ruby, ale kompilovaný
- **Inštalácia:**
  ```bash
  brew install crystal
  ```

### Lucky / Kemal
- **Popis:** Web frameworky pre Crystal

---

## 🔴 Clojure

### Clojure
- **Popis:** Dialekt Lispu na JVM
- **Inštalácia:**
  ```bash
  brew install clojure/tools/clojure
  ```

### Ring / Compojure
- **Popis:** Web frameworky pre Clojure

---

## 🔵 F#

### F#
- **Popis:** Funkčný jazyk od Microsoftu
- **Inštalácia:** Súčasť .NET SDK
- **Frameworky:**
  - **Giraffe** - Web framework

---

## 🟡 Dart

### Dart
- **Popis:** Jazyk od Googlu, používaný pre Flutter
- **Inštalácia:**
  ```bash
  brew install dart
  ```

### Flutter
- **Popis:** Framework pre mobilné a web aplikácie
- **Inštalácia:**
  ```bash
  brew install --cask flutter
  ```

---

## 🔷 Nim

### Nim
- **Popis:** Kompilovaný jazyk, syntax podobná Pythonu
- **Inštalácia:**
  ```bash
  brew install nim
  ```

---

## 🟣 Perl

### Perl
- **Popis:** Skriptovací jazyk
- **Inštalácia:**
  ```bash
  brew install perl
  ```

### Mojolicious
- **Popis:** Web framework pre Perl

---

## 🟢 R

### R
- **Popis:** Jazyk pre štatistiku a data science
- **Inštalácia:**
  ```bash
  brew install r
  ```

---

## 🔵 Julia

### Julia
- **Popis:** Vysokovýkonný jazyk pre vedecké výpočty
- **Inštalácia:**
  ```bash
  brew install julia
  ```

---

## 🟡 OCaml

### OCaml
- **Popis:** Funkčný jazyk s objektovým systémom
- **Inštalácia:**
  ```bash
  brew install ocaml
  ```

### Ocsigen
- **Popis:** Web framework pre OCaml

---

## 🔷 Erlang

### Erlang
- **Popis:** Jazyk pre distribuované systémy
- **Inštalácia:**
  ```bash
  brew install erlang
  ```
- **Použitie:** WhatsApp backend, Discord backend

---

## 🟢 Zig

### Zig
- **Popis:** Systémový programovací jazyk
- **Inštalácia:**
  ```bash
  brew install zig
  ```

---

## 🟡 V

### V
- **Popis:** Jednoduchý, rýchly jazyk
- **Inštalácia:**
  ```bash
  brew install vlang
  ```

---

## 📊 Zhrnutie Podľa Kategórií

### Web Frameworks
- **Ruby:** Rails, Sinatra
- **Elixir:** Phoenix
- **Scala:** Play Framework
- **Kotlin:** Ktor
- **Swift:** Vapor
- **Crystal:** Lucky, Kemal
- **Clojure:** Ring, Compojure
- **F#:** Giraffe
- **Dart:** Flutter
- **Perl:** Mojolicious

### Mobilné Frameworks
- **Dart:** Flutter
- **C#/.NET:** Xamarin, .NET MAUI
- **Kotlin:** Nativný Android
- **Swift:** Nativný iOS

### Data Science
- **R:** Štatistika a analýza dát
- **Julia:** Vedecké výpočty
- **Python:** Pandas, NumPy, SciPy (už máme)

### Systémové Jazyky
- **Rust:** ✅ (už máme)
- **Go:** ✅ (už máme)
- **Zig:** Nízkoúrovňový jazyk
- **Nim:** Kompilovaný jazyk
- **Crystal:** Kompilovaný Ruby-like jazyk

### Funkčné Jazyky
- **Haskell:** Čisto funkcionálny
- **Elixir:** Funkčný na Erlang VM
- **Clojure:** Dialekt Lispu
- **F#:** Funkčný .NET jazyk
- **OCaml:** Funkčný jazyk

### Skriptovacie Jazyky
- **Lua:** Hry, embedding
- **Perl:** Skriptovanie
- **Ruby:** Skriptovanie, web

---

## 🎯 Odporúčania Pre Vývoj

### Ak chceš...
- **Web Backend:** ASP.NET Core, Rails, Phoenix, Play Framework
- **Mobilné App:** Flutter, Xamarin/.NET MAUI
- **Data Science:** R, Julia
- **Systémové programovanie:** Zig, Nim, Crystal
- **Funkčné programovanie:** Haskell, Elixir, Clojure
- **Moderný JavaScript Runtime:** Deno, Bun

---

## 💡 Tip

Väčšina týchto jazykov môže byť nainštalovaná cez Homebrew:
```bash
brew search [nazov-jazyka]
brew install [nazov-jazyka]
```

Alebo pozri oficiálnu dokumentáciu každého jazyka pre najnovšie inštalačné inštrukcie.

---

*Tento zoznam nie je kompletný, existuje veľa ďalších jazykov a frameworkov, ale tieto sú najznámejšie a najpoužívanejšie.*

