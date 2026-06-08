# SPA Skeleton

Základní šablona pro vytváření aplikací s [`@VaclavKozelka-OpenSource/spa-framework`](../spa-framework). Projekt obsahuje veškerou potřebnou konfiguraci a příklady, jak psát komponenty, stránky a routy.

## Spuštění projektu

### Lokálně (bez Dockeru)

```bash
npm install
npm run dev
```

Aplikace bude spuštěna na `http://localhost:5173`.

### V Dockeru

```bash
make dev
```

Nebo ručně:

```bash
docker compose up -d
docker compose logs -f app
```

## Struktura projektu

```
src/
├── main.ts                    # Vstupní bod aplikace
├── style.css                  # Globální styly
├── config/
│   └── routes.json            # Definice tras
├── resources/
│   ├── components/            # Opakovaně použitelné UI prvky
│   │   └── linkComponent.ts
│   ├── pages/                 # Obsah jednotlivých tras
│   │   └── homePage.ts
│   └── layouts/               # Obalení stránek
│       └── default.ts
└── core/
    └── autoloader.ts          # Automatická registrace komponent
```

## Vytvoření komponenty

Komponenty jsou opakovaně použitelné prvky uživatelského rozhraní. Vytvářejí se jako třídy rozšiřující `Component`:

```typescript
// src/resources/components/myComponent.ts
import { Component } from '@VaclavKozelka-OpenSource/spa-framework';

export class MyComponent extends Component {
  render() {
    return `
      <div class="my-component">
        <p>Obsah komponenty</p>
      </div>
    `;
  }
}

// Registrace do DOM API — používá automatické jméno třídy
customElements.define('my-component', MyComponent);
```

### Komponenta se stavem

```typescript
export class Counter extends Component {
  protected state = {
    count: 0
  };

  render() {
    return `
      <div class="counter">
        <p>Počet: ${this.state.count}</p>
        <button class="increment">Zvýšit</button>
      </div>
    `;
  }

  connectedCallback() {
    super.connectedCallback();
    this.querySelector('.increment')?.addEventListener('click', () => {
      this.setState({ count: this.state.count + 1 });
    });
  }
}

customElements.define('counter-component', Counter);
```

### Komponenta s event listenery

```typescript
export class SearchField extends Component {
  protected state = {
    query: ''
  };

  render() {
    return `
      <input type="text" class="search-input" placeholder="Hledat...">
    `;
  }

  connectedCallback() {
    super.connectedCallback();
    
    const input = this.querySelector('.search-input') as HTMLInputElement;
    this.on('input', () => {
      this.setState({ query: input.value });
      this.emit('search', { query: input.value });
    });
  }
}

customElements.define('search-field', SearchField);
```

## Vytvoření stránky

Stránky představují obsah pro jednotlivé routy. Rozšiřují `Page`, která je speciální typ komponenty:

```typescript
// src/resources/pages/productPage.ts
import { Page } from '@VaclavKozelka-OpenSource/spa-framework';

export class ProductPage extends Page {
  render() {
    return `
      <div class="product">
        <h1>Produkt</h1>
        <p>Detail produktu</p>
      </div>
    `;
  }
}

customElements.define('product-page', ProductPage);
```

### Stránka s parametry z routy

```typescript
export class UserPage extends Page {
  protected state = {
    userId: null as string | null
  };

  connectedCallback() {
    super.connectedCallback();
    
    // Parametry z routy jsou dostupné přes this.params
    const userId = this.params.id;
    this.setState({ userId });
    
    // Fetch dat na základě parametru
    this.loadUser(userId);
  }

  private loadUser(userId: string) {
    // Načítání dat...
  }

  render() {
    return `
      <div class="user-detail">
        <h1>Profil uživatele</h1>
        <p>ID: ${this.state.userId}</p>
      </div>
    `;
  }
}

customElements.define('user-page', UserPage);
```

## Vytvoření layoutu

Layout obaluje stránku a poskytuje strukturu (header, footer, navigace). Rozšiřuje `Layout`:

```typescript
// src/resources/layouts/default.ts
import { Layout } from '@VaclavKozelka-OpenSource/spa-framework';

export class DefaultLayout extends Layout {
  render() {
    return `
      <div class="app-container">
        <header class="header">
          <nav>
            <a href="/" class="nav-link">Domů</a>
            <a href="/about" class="nav-link">O nás</a>
          </nav>
        </header>
        
        <main class="main-content">
          <slot></slot>
        </main>
        
        <footer class="footer">
          <p>&copy; 2026 Moje aplikace</p>
        </footer>
      </div>
    `;
  }
}

customElements.define('default-layout', DefaultLayout);
```

**Poznámka**: `<slot></slot>` je místo, kde se vkládá obsah stránky.

## Přidání routy

Routy se definují v `src/config/routes.json`:

```json
[
  {
    "name": "app.home",
    "path": "/",
    "view": "home-page",
    "layout": "default-layout"
  },
  {
    "name": "app.about",
    "path": "/about",
    "view": "about-page",
    "layout": "default-layout"
  },
  {
    "name": "app.user",
    "path": "/user/:id",
    "view": "user-page",
    "layout": "default-layout"
  }
]
```

### Struktura objektu routy

| Vlastnost | Typ | Popis |
|-----------|-----|-------|
| `name` | string | Jedinečný identifikátor routy (používá se v `path()`) |
| `path` | string | Cesta URL (podpora `:paramName` pro parametry) |
| `view` | string | Název web komponenty (view) — musí být malými písmeny s pomlčkami |
| `layout` | string | Název web komponenty layoutu — musí být malými písmeny s pomlčkami |

### Generování odkazů

V komponentách používej funkci `path()` k bezpečnému generování URL:

```typescript
import { path } from '@VaclavKozelka-OpenSource/spa-framework';

export class Navigation extends Component {
  render() {
    const homeUrl = path('app.home');
    const userUrl = path('app.user', { id: '123' });
    
    return `
      <nav>
        <a href="${homeUrl}">Domů</a>
        <a href="${userUrl}">Profil</a>
      </nav>
    `;
  }
}
```

## Komunikace mezi komponentami

Framework poskytuje globální event systém bez potřeby prop drilling:

```typescript
// Komponenta A — vyslání události
export class SearchForm extends Component {
  connectedCallback() {
    super.connectedCallback();
    const button = this.querySelector('button');
    button?.addEventListener('click', () => {
      this.emit('search-submitted', { query: 'test' });
    });
  }
}

// Komponenta B — poslech
export class SearchResults extends Component {
  connectedCallback() {
    super.connectedCallback();
    this.listen('search-submitted', (data) => {
      console.log('Hledáme:', data.query);
      this.performSearch(data.query);
    });
  }
}
```

Listenerů se automaticky zbavuješ při odpojení komponenty.

## Styling

Projekt je připravený na práci s **Tailwind CSS v4**. Styly jsou definovány přímo v HTML stringech:

```typescript
export class Button extends Component {
  render() {
    return `
      <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Klikni na mě
      </button>
    `;
  }
}
```

Globální styly jsi může přidat do `src/style.css`.

## Build a deployment

### Produkční build

```bash
npm run build
```

Vygeneruje optimalizovanou aplikaci v adresáři `dist/`.

### Servování

```bash
npm run preview
```

Nebo v Dockeru:

```bash
make serve
```

Aplikace bude dostupná na `http://localhost:3000`.

## Tipy a triky

### Dynamické importy

```typescript
// Lazy loading komponenty
const module = await import('./components/heavy.ts');
```

### State management

Pro složitější aplikace si můžeš vytvořit vlastní state management, nebo použít globální event systém.

### TypeScript

Projekt je v TypeScriptu. Kontrolu typů provedeš příkazem:

```bash
npm run typecheck
```

## Struktura balíčků

- [`@VaclavKozelka-OpenSource/spa-framework`](../spa-framework) — Framework s jádrem
- `spa-skeleton` — Tato šablona

## Licence

MIT — viz [`spa-framework/LICENSE.md`](../spa-framework/LICENSE.md)

## Potřebuješ pomoc?

Prostuduj si kód v `src/resources/` — obsahuje úplné příklady komponent, stránek a layoutů.
