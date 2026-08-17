@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo  Consulta de CNPJ - Validar e Testar
echo ============================================
echo.

if not exist "node_modules" (
    echo Instalando dependencias ^(primeira vez^)...
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERRO] Falha ao instalar dependencias.
        pause
        exit /b 1
    )
    echo.
)

echo Rodando lint...
call npm run lint
if errorlevel 1 (
    echo.
    echo [AVISO] O lint encontrou problemas ^(veja acima^). Build vai continuar mesmo assim.
)

echo.
echo Validando build de producao...
call npm run build
if errorlevel 1 (
    echo.
    echo [ERRO] O build falhou. Corrija os erros acima antes de testar.
    pause
    exit /b 1
)

echo.
echo Build OK. Iniciando servidor de desenvolvimento...
echo O navegador vai abrir sozinho em alguns segundos em http://localhost:5173
echo Pressione Ctrl+C nesta janela para parar o servidor quando terminar.
echo.

start "" cmd /c "timeout /t 3 >nul & start http://localhost:5173"
call npm run dev

endlocal
