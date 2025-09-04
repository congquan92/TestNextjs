project/
│── server.js
│── .env
│
├── routes/
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   └── authRoutes.js
│
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   ├── orderController.js
│   └── authController.js
│
└── models/
    ├── userModel.js
    ├── productModel.js
    ├── orderModel.js
    └── ...



project/
│── package.json
│── server.js                # Điểm khởi động chính
│── .env                     # Config (PORT, DB_USER, DB_PASS, ...)
│
├── config/
│   └── db.js                # Kết nối MySQL
│
├── models/
│   └── userModel.js         # Truy vấn database cho bảng User
│
├── controllers/
│   └── userController.js    # Xử lý logic CRUD
│   |___.......
├── routes/
│   └── userRoutes.js  
    |___....      # Định nghĩa API endpoint
│
└── middleware/
    └── errorHandler.js      # Middleware xử lý lỗi (optional)
