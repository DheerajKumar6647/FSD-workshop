# HRMS – MERN Stack

## 1. Backend (server)
```bash
cd server
npm install
# edit .env  -> set MONGO_URI to YOUR MongoDB server, and a long JWT_SECRET
npm run seed     # creates admin@hrms.com / Admin@123 + 2 departments
npm run dev      # API on http://localhost:5000
```

### MONGO_URI examples
| Your setup | MONGO_URI |
|---|---|
| No auth | `mongodb://SERVER_IP:27017/hrms` |
| With username/password | `mongodb://USER:PASSWORD@SERVER_IP:27017/hrms?authSource=admin` |
| MongoDB Atlas | `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/hrms` |

If the password has special characters (@ : / ?), URL-encode them (`@` -> `%40`).
Make sure the server firewall allows port 27017 from your PC, and `bindIp` in mongod.conf is not only 127.0.0.1.

## 2. Frontend (client)
```bash
cd client
npm install
# .env -> VITE_API_URL=http://localhost:5000/api
npm run dev      # http://localhost:5173
```
The React app never talks to MongoDB directly. Flow: React -> Axios -> Express API -> Mongoose -> MongoDB.

## Roles
Admin: everything | Manager: own team (employees, attendance, approve leave) | Employee: own data.
New sign-ups are Employees; Admin can change roles in Employees -> Edit.
