# Employee Data Manager

A full-stack web application built using Node.js, Express, MySQL,
HTML and CSS for Practical No. 6.

## Features

- Employee data entry through a web form
- Server-side input validation
- Employee records stored in a MySQL database
- Employee data appended to a local text file
- Reporting page displaying records from MySQL
- Parameterized SQL queries

## Requirements

- Node.js and npm
- MySQL Server

## Setup

1. Clone or download this repository.
2. Install dependencies:

   npm install

3. Create the database and table using `sql/database.sql`.
4. Create a MySQL user with permission to access `employee_manager`.
5. Copy `.env.example` to `.env` and enter your local database credentials.
6. Start the application:

   npm start

7. Open http://localhost:3000 in your browser.

## Routes

- `/` — Employee entry form
- `/report` — Employee report
- `/health` — Server health check

## Storage

The application inserts employee data into MySQL and appends a
record to `data/employees.txt`.

The `.env` file, `node_modules`, and generated employee data should
not be committed to Git.
