# Employee Data Manager

A simple full-stack web application developed as part of the **MCA Web Technologies** academic project. It allows users to enter employee details, store records in a MySQL database, and maintain a local text-file copy.

## Features
- Add employee details through a web form.
- Store employee records in MySQL.
- Append submitted records to a local text file.
- View employee records through a reporting page.

## Tech Stack
- **Frontend:** HTML, CSS
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **File Handling:** Node.js File System (`fs`)

## Project Structure
```text
employee-data-manager/
├── public/          # Frontend files
├── data/            # Employee text file
├── sql/             # Database setup
├── app.js           # Express application
├── db.js            # MySQL connection
├── package.json
└── .env             # Database configuration
```

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/nehasawant99/employee-data-manager.git
   cd employee-data-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the MySQL database and employees table using the SQL file in `sql/`.

4. Configure your database credentials in `.env`.

5. Start the application:
   ```bash
   npm start
   ```

6. Open `http://localhost:3000` in your browser.

## Academic Project
**Course:** Master of Computer Applications (MCA)  
**Subject:** Web Technologies
