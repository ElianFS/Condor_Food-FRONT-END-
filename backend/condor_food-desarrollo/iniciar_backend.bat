@echo off
chcp 65001 > nul
title Iniciar Backend Condor Food - Microservicios Spring Boot
echo ==============================================================================
echo        CÓNDOR FOOD - BACKEND SPRING BOOT (EVALUACIÓN PARCIAL 3)
echo ==============================================================================
echo.
echo Iniciando los microservicios principales para la integración con el frontend...
echo.
echo [1/5] Iniciando API Gateway (Puerto 8080)...
start "API Gateway :8080" cmd /k "cd apigateway && mvnw.cmd spring-boot:run"

timeout /t 5 /nobreak > nul

echo [2/5] Iniciando Servicio de Autenticación (Puerto 8086)...
start "Autenticación :8086" cmd /k "cd autenticacion && mvnw.cmd spring-boot:run"

timeout /t 3 /nobreak > nul

echo [3/5] Iniciando Servicio de Usuarios (Puerto 8081)...
start "Usuarios :8081" cmd /k "cd usuario && mvnw.cmd spring-boot:run"

timeout /t 3 /nobreak > nul

echo [4/5] Iniciando Servicio de Inventario / Productos (Puerto 8082)...
start "Inventario :8082" cmd /k "cd inventario && mvnw.cmd spring-boot:run"

timeout /t 3 /nobreak > nul

echo [5/5] Iniciando Servicio de Pedidos (Puerto 8085)...
start "Pedidos :8085" cmd /k "cd pedido && mvnw.cmd spring-boot:run"

echo.
echo ==============================================================================
echo Microservicios iniciados en segundo plano.
echo API Gateway: http://localhost:8080
echo Swagger UI Inventario: http://localhost:8082/swagger-ui/index.html
echo Swagger UI Usuarios: http://localhost:8081/swagger-ui/index.html
echo Swagger UI Pedidos: http://localhost:8085/swagger-ui/index.html
echo ==============================================================================
pause
