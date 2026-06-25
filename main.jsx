* {
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background-color: #f0f2f5;
  margin: 0;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 30px 20px;
}

h1 {
  text-align: center;
  color: #2c3e50;
}

.card {
  background: #fff;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

input,
select {
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 14px;
}

button {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 8px;
  font-size: 14px;
}

button:hover {
  background-color: #1d4ed8;
}

.link {
  text-align: center;
  color: #2563eb;
  cursor: pointer;
  margin-top: 12px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.logout-btn {
  background-color: #dc2626;
}

.logout-btn:hover {
  background-color: #b91c1c;
}

.leave-form {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px;
  font-size: 13px;
  text-align: left;
}

th {
  background-color: #f3f4f6;
}

.status {
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.status.pending {
  background-color: #fef3c7;
  color: #92400e;
}

.status.approved {
  background-color: #d1fae5;
  color: #065f46;
}

.status.rejected {
  background-color: #fee2e2;
  color: #991b1b;
}

.cancel-btn {
  background-color: #6b7280;
  padding: 5px 10px;
  font-size: 12px;
}

.cancel-btn:hover {
  background-color: #4b5563;
}

.empty-msg {
  color: #6b7280;
  font-style: italic;
}
