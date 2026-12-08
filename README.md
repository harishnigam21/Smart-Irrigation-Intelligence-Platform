# Smart Irrigation Intelligence Platform

Smart Irrigation Intelligence Platform is a web app for managing farms, devices, and sensors and monitoring soil moisture, water flow, and temperature. The dashboard summarizes farm activity, and the alerts inbox lets users review, star, and prioritize anomalies.

## How it works

- [`frontend/`](frontend/) contains the Next.js and React interface. Users can register, sign in, configure farms and devices, browse readings, and manage alerts.
- [`backend/`](backend/) contains the TypeScript Express API. It uses JWTs for user sessions and MongoDB to store accounts, farm and device records, readings, and alerts.
- The API queues incoming readings in Redis using BullMQ. Its workers save readings, update sensor activity, and generate alerts when readings cross configured thresholds. Socket.IO delivers new readings and alerts to connected clients.

## Local development

### Prerequisites

- Node.js 22 or newer and npm.
- MongoDB with transaction support, such as MongoDB Atlas or a local replica set. Farm, device, and sensor operations use transactions.
- Redis available at `localhost:6379`. The backend uses this address in [`backend/src/config/redis.ts`](backend/src/config/redis.ts).

### Configure the environment

Create `backend/.env` with the following values. Replace the MongoDB URI with your own and use two distinct, randomly generated JWT secrets.

```dotenv
PORT=5000
CLIENT_URL=http://localhost:3000
IN_PRODUCTION=false
MONGO_URI=mongodb://localhost:27017/smart_irrigation?replicaSet=rs0
ACCESS_TOKEN_KEY=replace-with-a-random-access-token-secret
REFRESH_TOKEN_KEY=replace-with-a-random-refresh-token-secret
```

The example URI assumes an initialized local replica set named `rs0`. Leave `TOP_DOMAIN` unset for localhost. It controls the domain of the authentication cookies when set. `IN_PRODUCTION=true` enables secure cookies and requires HTTPS for the application.

Create `frontend/.env.local` with the API origin and site name.

```dotenv
NEXT_PUBLIC_BACKEND_HOST=http://localhost:5000
NEXT_PUBLIC_SITE_NAME="Smart Irrigation Intelligence Platform"
```

Use `localhost` consistently in both files and in the browser. If you change a port, update the corresponding URL in the other app's configuration.

### Start the API and web app

With MongoDB and Redis running, start the API in a terminal at the repository root.

```sh
cd backend
npm ci
npm run dev
```

In a second terminal at the repository root, start the web app.

```sh
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000` and register or sign in. Visit `http://localhost:5000/health` to confirm that the API responds. To see readings in the dashboard, create a farm and register a device before submitting telemetry for that device.

## API overview

| Endpoint | Purpose |
| --- | --- |
| `GET /health` | Check whether the API responds |
| `POST /api/register`, `POST /api/login` | Create an account and sign in |
| `GET /api/summary` | Fetch dashboard totals and summary data |
| `GET /api/farms`, `POST /api/farm` | List farms and create a farm |
| `GET /api/device`, `POST /api/device` | List and register devices |
| `GET /api/sensor`, `POST /api/sensor` | List and configure sensors |
| `GET /api/readings`, `POST /api/readings` | Fetch historical readings and submit telemetry |
| `GET /api/alerts` | List alerts |

Submit readings as JSON with a registered `deviceId` and numeric `soilMoisture`, `waterFlow`, and `temperature` values. A `202 Accepted` response means the reading was queued for background processing.

## Production builds

Run `npm run build` inside each app directory. From `frontend/`, use `npm start` to serve the Next.js build. From `backend/`, run `node dist/src/server.js` to start the compiled API and its workers. The backend's `npm start` script currently points to `dist/server.js`, while TypeScript emits `dist/src/server.js`.

## License

[Apache License 2.0](LICENSE)
