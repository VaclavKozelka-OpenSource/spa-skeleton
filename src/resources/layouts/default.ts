import { Layout } from "@VaclavKozelka-OpenSource/spa-framework";

export class Default extends Layout {
    render() {
        return `
            <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
                <main class="flex-1 max-w-6xl w-full mx-auto p-6">
                    <slot></slot> 
                </main>
            </div>
        `;
    }
}

customElements.define("default-layout", Default);