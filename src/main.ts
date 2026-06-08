import './style.css'
import { Router, App } from "@VaclavKozelka-OpenSource/spa-framework";

// In this json you can define your routes
import APP_ROUTES from "@/config/routes.json";

// Auto discovery components
import.meta.glob('@/resources/components/**/*.ts', { eager: true });

// Auto discovery pages
import.meta.glob('@/resources/pages/**/*.ts', { eager: true });

// Auto discovery layouts
import.meta.glob('@/resources/layouts/**/*.ts', { eager: true });

const router = new Router(APP_ROUTES);
const app = new App(router);

document.addEventListener('DOMContentLoaded', () => app.boot());