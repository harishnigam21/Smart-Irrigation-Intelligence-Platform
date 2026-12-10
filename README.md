# Smart Irrigation Intelligence Platform

## Description

A full-stack web application for monitoring irrigation across multiple farms. It tracks soil moisture, water flow, and temperature from registered devices, shows live and historical readings, and flags unusual conditions so users can decide where to investigate.

## Tech Stack

TypeScript, Next.js, React, Tailwind CSS, Redux Toolkit, Node.js, Express, MongoDB, Mongoose, Redis, BullMQ, Socket.IO, JWT, bcrypt, node-cron

## What users can do

- **Manage farms, devices, and sensors.** Keep track of which equipment belongs to each farm.
- **Monitor irrigation from a dashboard.** See farm activity at a glance and review sensor readings over time.
- **Review and prioritize alerts.** See which readings triggered alerts, such as low soil moisture or invalid water flow, and star alerts for follow-up.

## How the technology fits together

| Technology | How it is used |
| --- | --- |
| TypeScript | Defines data types across the web app and API, including sensor readings and alerts. |
| Next.js, React, and Tailwind CSS | Build and style the dashboard, farm and device screens, and alerts inbox. |
| Redux Toolkit | Manages shared dashboard, alert, and connection state in the browser. |
| Node.js and Express | Run the REST API for account access, farm and device management, and sensor data ingestion. |
| MongoDB and Mongoose | Store accounts, farms, devices, sensor readings, and alerts. Mongoose defines the data models and supports transactions for related changes. |
| Redis and BullMQ | Queue readings and alert jobs for background processing. Redis also caches dashboard summaries. |
| Socket.IO | Pushes new readings and alerts to connected browsers as they become available. |
| JWT and bcrypt | Manage signed-in sessions with access and refresh tokens and hash passwords before storage. |
| node-cron | Schedules recurring checks for missing sensor data. |

When a registered device submits a reading, the API validates it and places it on a queue. A background worker saves the reading, updates sensor activity, and checks the values against thresholds. If a reading triggers an alert, a separate worker saves it. Socket.IO delivers the resulting updates to the browser.

## License

[Apache License 2.0](LICENSE)
