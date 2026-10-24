
const express = require('express');
const fs = require('node:fs/promises');
const path = require('node:path');
require('dotenv').config();

const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'data', 'employees.txt');

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/employees', async (req, res) => {
    const name = String(req.body.employee_name || '').trim();
    const email = String(req.body.email || '').trim();
    const department = String(req.body.department || '').trim();
    const salary = Number(req.body.salary);

    if (
        !name || name.length > 100 ||
        !email || email.length > 150 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !department || department.length > 100 ||
        !Number.isFinite(salary) ||
        salary <= 0 || salary > 99999999.99
    ) {
        return res.status(400).send('Invalid employee details.');
    }

    try {
        // 1. Insert employee into MySQL.
        const [result] = await db.execute(
            `INSERT INTO employees
             (employee_name, email, department, salary)
             VALUES (?, ?, ?, ?)`,
            [name, email, department, salary]
        );

        // 2. Append employee details to the text file.
        const safeValues = [
            result.insertId, name, email, department,
            salary.toFixed(2), new Date().toISOString()
        ].map(value =>
            String(value).replace(/[\t\r\n|]/g, ' ')
        );

        await fs.appendFile(
            dataFile,
            safeValues.join(' | ') + '\n',
            'utf8'
        );

        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <link rel="stylesheet" href="/style.css">
                <title>Employee Saved</title>
            </head>
            <body>
                <main class="container">
                    <section class="panel">
                        <h1>Employee Saved Successfully</h1>
                        <p>Employee ID: ${result.insertId}</p>
                        <p>Record saved to MySQL and the text file.</p>
                        <a class="button-link" href="/">Add Another Employee</a>
                        <br>
                        <a class="report-link" href="/report">View Employee Report</a>
                    </section>
                </main>
            </body>
            </html>
        `);
    } catch (error) {
        console.error('Save failed:', error.message);
        res.status(500).send(
            'Could not save employee. Check the server terminal.'
        );
    }
});


app.get('/report', async (req, res) => {
    try {
        const [employees] = await db.query(
            `SELECT id, employee_name, email, department, salary, created_at
             FROM employees
             ORDER BY id DESC`
        );

        const rows = employees.map(employee => `
            <tr>
                <td>${employee.id}</td>
                <td>${escapeHtml(employee.employee_name)}</td>
                <td>${escapeHtml(employee.email)}</td>
                <td>${escapeHtml(employee.department)}</td>
                <td>₹${Number(employee.salary).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })}</td>
                <td>${new Date(employee.created_at).toLocaleString('en-IN')}</td>
            </tr>
        `).join('');

        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <link rel="stylesheet" href="/style.css">
                <title>Employee Report</title>
            </head>
            <body>
                <main class="container">
                    <header>
                        <p class="eyebrow">EMPLOYEE MANAGEMENT</p>
                        <h1>Employee Report</h1>
                        <p>Employee records retrieved from MySQL.</p>
                    </header>

                    <section class="panel">
                        <h2>Total Employees: ${employees.length}</h2>

                        <div class="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                        <th>Salary</th>
                                        <th>Created At</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${rows || '<tr><td colspan="6">No employees found.</td></tr>'}
                                </tbody>
                            </table>
                        </div>

                        <div style="text-align: center; margin-top: 20px;">
    <a href="/" class="button-link">Add Employee</a>
</div>
                    </section>
                </main>
            </body>
            </html>
        `);
    } catch (error) {
        console.error('Report failed:', error.message);
        res.status(500).send('Unable to load the employee report.');
    }
});

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

app.get('/health', (req, res) => {
    res.json({ status: 'running' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
