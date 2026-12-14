import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    base: "/baseball-performance-command-centre/",

    build: {
        rollupOptions: {
            input: {
                main: resolve(
                    __dirname,
                    "index.html"
                ),

                redirect: resolve(
                    __dirname,
                    "auth.html"
                )
            }
        }
    }
});