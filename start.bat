@echo off
echo 启动前后端分离项目...

docker-compose down
docker-compose build
docker-compose up -d

echo 项目启动完成！
echo 前端访问：http://localhost:3000
echo 后端 API：http://localhost:8080/api
pause