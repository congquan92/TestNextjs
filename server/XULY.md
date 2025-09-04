sơ đồ luồng xử lý (request → route → controller → model → DB → response) theo cấu trúc **ExpressJS + MySQL** 

---

## 🔄 Luồng xử lý trong ExpressJS CRUD

```
[Client] (Postman / Frontend / Curl)
    |
    v
[Express Server: server.js]
    |
    v
[Routes]  (routes/userRoutes.js)
    - Xác định endpoint: GET /api/users
    |
    v
[Controller]  (controllers/userController.js)
    - Nhận request
    - Gọi hàm trong model
    |
    v
[Model]  (models/userModel.js)
    - Truy vấn DB (MySQL)
    |
    v
[Database]  (MySQL)
    - Thực thi SQL
    - Trả kết quả
    |
    v
[Model]
    - Nhận dữ liệu từ DB
    |
    v
[Controller]
    - Xử lý logic (nếu cần)
    - Trả JSON response
    |
    v
[Client]
    - Nhận JSON response
```

---

## 📌 Ví dụ cụ thể: GET `/api/users/1`

1. Client gọi:

   ```
   GET http://localhost:5000/api/users/1
   ```

2. `server.js` gắn route:

   ```js
   app.use('/api/users', userRoutes);
   ```

3. `userRoutes.js` khớp route:

   ```js
   router.get('/:id', userController.getUser);
   ```

4. `userController.js` gọi model:

   ```js
   const user = await userModel.getUserById(req.params.id);
   ```

5. `userModel.js` truy vấn DB:

   ```js
   const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
   return rows[0];
   ```

6. MySQL trả về dữ liệu user → model → controller → client:

   ```json
   {
     "id": 1,
     "name": "Alice",
     "email": "alice@example.com"
   }
   ```

---

👉 Đây chính là flow **MVC trong ExpressJS**:

* **Route**: định nghĩa đường đi.
* **Controller**: xử lý nghiệp vụ.
* **Model**: làm việc với DB.
* **Middleware**: (nếu có) xử lý chung (auth, error, logging).

---

Bạn có muốn mình minh họa thêm **sơ đồ có middleware (auth + errorHandler)** xen vào flow không?
