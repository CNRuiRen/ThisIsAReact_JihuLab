


# 项目结构规划

    my-project/
    ├── frontend/          # React 前端项目
    ├── backend/           # Java 后端项目
    ├── docker-compose.yml # 容器编排
    └── README.md

# 一键启动脚本
    start.sh（Linux/Mac）
    start.bat（Windows）

# 本地开发
    # 1. 启动后端
        cd backend
        ./mvnw spring-boot:run
    # 或
        mvn spring-boot:run

    # 2. 启动前端（另一个终端）
        cd frontend
        npm install
        npm run dev

    # 3. 访问应用
    # 前端：http://localhost:3000
    # 后端：http://localhost:8080/api/hello









