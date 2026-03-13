# StudentRegestration.api

Simple ASP.NET Core Web API for student/user registration and login with an Angular 19 + Bootstrap frontend.

## Requirements
- .NET 10 SDK
- EF Core tools (optional): `dotnet tool install --global dotnet-ef`
- A database provider supported by EF Core (configure via `appsettings.json`)
- Node.js and Angular CLI for the frontend (Angular 19)

## Project layout
- `Controllers/UsersController.cs` — API endpoints
- `Model/StudentDbContext.cs` — EF Core DbContext and `User` model
- `appsettings.json` — connection strings and settings
- `Properties/launchSettings.json` — local launch URLs
- `frontend/` — Angular 19 app (adjust path if different)

## Local URLs
From `Properties/launchSettings.json`:
- HTTP: `http://localhost:5085`
- HTTPS: `https://localhost:7186`

API endpoints (controller route is `api`):
- `GET  /api/GetUsers` — get all users
- `POST /api/CreateNewUser` — create user
- `POST /api/Login` — login

Example curl requests:

- Get users:
  `curl http://localhost:5085/api/GetUsers`

- Create user:
  `curl -X POST http://localhost:5085/api/CreateNewUser -H "Content-Type: application/json" -d '{"emailId":"you@example.com","Password":"P@ssw0rd","fullNme":"Your Name","mobileNo":"1234567890","createdDate":"2026-03-13T12:00:00"}'`

- Login:
  `curl -X POST http://localhost:5085/api/Login -H "Content-Type: application/json" -d '{"emailId":"you@example.com","Password":"P@ssw0rd"}'`

## Run backend (development)
1. Configure connection string in `appsettings.json`.
2. (Optional) Add & apply EF migrations:
   - `dotnet ef migrations add InitialCreate`
   - `dotnet ef database update`
3. Restore and run:
   - `dotnet restore`
   - `dotnet run`
4. APIs will be available at the URLs above.

## Frontend (Angular 19 + Bootstrap)
1. In the frontend directory:
   - `npm install`
   - `ng serve` (default `http://localhost:4200`)

2. Configure CORS or proxy. Example `proxy.conf.json` to forward `/api` to backend:

```json
{
  "/api": {
    "target": "http://localhost:5085",
    "secure": false,
    "changeOrigin": true
  }
}
```

Start Angular with proxy:
- `ng serve --proxy-config proxy.conf.json`

Ensure the frontend's environment config points to `/api` or the full backend URL.

## Notes and warnings
- Controller route is `api` so endpoints are `/{api}/{action}` (e.g., `/api/CreateNewUser`).
- Passwords are currently stored in plain text — replace with secure hashing before production.
- Adjust `appsettings.json` connection string and CORS policy as required.

If you want, I can also add `proxy.conf.json` under the frontend directory or a sample `appsettings.json` template.