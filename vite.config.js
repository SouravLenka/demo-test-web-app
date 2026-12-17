import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const demoUsers = [
  { id: "101", name: "Avery Johnson", email: "avery@example.test", role: "Administrator", status: "Active" },
  { id: "102", name: "Morgan Lee", email: "morgan@example.test", role: "Editor", status: "Active" },
  { id: "103", name: "Taylor Smith", email: "taylor@example.test", role: "Viewer", status: "Invited" }
];

function demoApi() {
  return {
    name: "bugscout-demo-api",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const url = new URL(request.url ?? "/", "http://127.0.0.1:5173");
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5173");

        if (url.pathname === "/api/health" && request.method === "GET") {
          response.end(JSON.stringify({ status: "ok", service: "northstar-demo-api" }));
          return;
        }

        if (url.pathname === "/api/users" && request.method === "GET") {
          response.end(JSON.stringify({ users: demoUsers }));
          return;
        }

        const userMatch = url.pathname.match(/^\/api\/users\/(\d+)$/);
        if (userMatch && request.method === "GET") {
          const user = demoUsers.find((item) => item.id === userMatch[1]);
          response.statusCode = user ? 200 : 404;
          response.end(JSON.stringify(user ?? { message: "User not found" }));
          return;
        }

        if (url.pathname === "/api/login" && request.method === "POST") {
          let body = "";
          request.on("data", (chunk) => { body += chunk; });
          request.on("end", () => {
            let payload = {};
            try { payload = JSON.parse(body || "{}"); } catch { /* invalid JSON uses empty payload */ }
            if (!payload.email || !payload.password) {
              response.statusCode = 400;
              response.end(JSON.stringify({ message: "Email and password are required." }));
              return;
            }
            response.end(JSON.stringify({
              message: "Demo sign-in accepted. No real account was created.",
              user: { name: "Demo Tester", email: payload.email }
            }));
          });
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), demoApi()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true }
});