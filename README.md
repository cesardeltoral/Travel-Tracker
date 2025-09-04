# Travel Tracker

A simple Express + PostgreSQL web application to track countries you’ve visited.  
Users can add countries, store them in the database, and see a map highlighting visited locations. Flash messages show success or error feedback, and credentials are managed securely with environment variables.

---

## Features

- Add countries to your visited list
- View a world map with highlighted countries
- PostgreSQL database for persistent storage
- Flash messages for user feedback
- `.env` configuration for secrets

---

## Screenshot

![Travel Tracker Screenshot](public/images/screenshot.png)

---

## Tech Stack

- **Node.js** / **Express**
- **PostgreSQL** (`pg` client)
- **EJS** templates
- **connect-flash** for alerts
- **express-session** for session management
- **dotenv** for environment variables

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) & npm
- [PostgreSQL](https://www.postgresql.org/) database with:
  - `countries` table (country_code, country_name)
  - `visited_countries` table (country_code)

### Installation

```bash
git clone https://github.com/yourusername/travel-tracker.git
cd travel-tracker
npm install

Configuration

Create a .env file in the project root:

PGUSER=postgres
PGPASSWORD=yourpassword
PGHOST=localhost
PGDATABASE=world
PGPORT=5432
SESSION_SECRET=yourSecretKey

Run
node index.js
# or
npm start


Visit http://localhost:3000

Folder Structure
project-root/
│  index.js
│  package.json
│  .env
│  README.md
├─ views/
│   index.ejs
├─ public/
│  ├─ images/
│  │   screenshot.png
│  └─ styles/
│      main.css
└─ node_modules/

License

MIT License – feel free to modify and use.
```
