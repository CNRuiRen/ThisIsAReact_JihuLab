#!/bin/bash
echo "=== 检查 Maven 依赖版本 ==="

# 检查关键依赖
echo "1. Spring Boot 版本:"
grep -n "spring-boot.version" pom.xml

echo -e "\n2. Java 版本:"
grep -n "java.version" pom.xml

echo -e "\n3. 安全相关:"
grep -E "(druid|fastjson|jwt)\.version" pom.xml

echo -e "\n4. 建议升级:"
echo "- Fastjson: 当前 2.0.58，最新 2.0.62"
echo "- Hutool: 确保使用 5.8.x"
echo "- Druid: 当前 1.2.23，已是稳定版"