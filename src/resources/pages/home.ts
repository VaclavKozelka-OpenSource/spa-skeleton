import { Page } from "@VaclavKozelka-OpenSource/spa-framework";

export class Home extends Page {
    render() {
        return `
            <div class="max-w-4xl mx-auto p-12">
                <header class="mb-12 border-b border-slate-800 pb-8">
                    <h1 class="text-5xl font-extrabold text-white mb-4">
                        Vítejte v <span class="text-sky-500">SPA Frameworku</span>
                    </h1>
                    <p class="text-xl text-slate-400">Váš nový projekt byl úspěšně inicializován.</p>
                </header>

                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <h2 class="text-lg font-bold text-white mb-3">🚀 Rychlý start</h2>
                        <ul class="text-slate-400 space-y-2 text-sm">
                            <li>• Vytvořte novou stránku v <code>src/resources/pages/</code></li>
                            <li>• Definujte komponenty v <code>src/resources/components/</code></li>
                            <li>• Registrujte cesty v routeru</li>
                        </ul>
                    </div>

                    <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <h2 class="text-lg font-bold text-white mb-3">🛠 Diagnostika</h2>
                        <div class="flex items-center gap-2 text-sm text-emerald-400">
                            <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            Framework běží v pořádku
                        </div>
                    </div>
                </div>

                <footer class="mt-16 text-center text-slate-600 text-sm">
                    Stvořeno pro rychlé a čisté SPA aplikace.
                </footer>
            </div>
        `;
    }
}

customElements.define("home-page", Home);