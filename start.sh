#!/bin/bash

echo "启动前后端分离项目..."

# 检查 Docker
if ! command -v docker &> /dev/null; then
    echo "错误：需要安装 Docker"
    exit 1
fi

# 构建并启动
docker-compose down
docker-compose build
docker-compose up -d

echo "项目启动完成！"
echo "前端访问：http://localhost:3000"
echo "后端 API：http://localhost:8080/api"
echo "数据库管理：http://localhost:8081（可添加 phpMyAdmin）"