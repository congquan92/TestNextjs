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




    --------------------------
    Ví dụ trong thực tế một dự án e-commerce nhỏ:
    project/
│── server.js
│── .env
│
├── config/
│   └── db.js
│
├── models/
│   ├── userModel.js
│   ├── productModel.js
│   └── orderModel.js
│
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   └── orderController.js
│
├── routes/
│   ├── userRoutes.js
│   ├── productRoutes.js
│   └── orderRoutes.js
│
└── middleware/
    ├── authMiddleware.js
    └── errorHandler.js

