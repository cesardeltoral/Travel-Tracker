import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import session from "express-session";
import flash from "connect-flash";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3000;

const db = new pg.Client({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

await db.connect(); // connect once, at startup

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(flash());

// Make flash messages available in all templates
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT country_code FROM visited_countries");
    const countries = result.rows.map((row) => row.country_code);
    res.render("index.ejs", {
      countries: countries,
      total: countries.length,
    });
  } catch (err) {
    console.error("Error executing query", err.stack);
    res.status(500).send("Database error");
  }
});

app.post("/add", async (req, res) => {
  const added_country = req.body.country;

  try {
    // First query: get the country_code from countries
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) = LOWER($1);",
      [added_country]
    );

    if (result.rows.length === 0) {
      req.flash("error", "Country not found. Please try again.");
      return res.redirect("/");
    }
    console.log(result.rows);
    const country_code = result.rows[0].country_code;
    console.log(country_code); // e.g. "AR" for Argentina

    // Second query: insert into visited_countries
    await db.query(
      "INSERT INTO visited_countries (country_code) VALUES ($1) ON CONFLICT (country_code) DO NOTHING;",
      [country_code]
    );

    req.flash("success", `${added_country} added successfully!`);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    req.flash("error", "Database error. Please try again later.");
    res.redirect("/");
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
