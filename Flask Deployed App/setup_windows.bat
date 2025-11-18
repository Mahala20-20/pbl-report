@echo off
REM Setup script for Windows
REM This script creates a Python virtual environment and installs dependencies

echo 🌿 Plant Disease Detection - Windows Setup Script 🌿
echo ================================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed or not in PATH.
    echo    Please install Python 3.9 or later from https://www.python.org/
    pause
    exit /b 1
)

echo ✅ Python found:
python --version
echo.

REM Navigate to script directory
cd /d "%~dp0"

REM Create virtual environment
echo 📦 Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo 🔌 Activating virtual environment...
call venv\Scripts\activate.bat

REM Upgrade pip
echo ⬆️  Upgrading pip...
python -m pip install --upgrade pip

REM Install dependencies
echo 📥 Installing dependencies from requirements.txt...
pip install -r requirements.txt

REM Note about PyTorch
echo.
echo 📝 Note: The requirements.txt includes PyTorch CPU version.
echo    If you need GPU support, you can install PyTorch with CUDA separately:
echo    pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118
echo.

REM Check if model file exists
if not exist "plant_disease_model_1_latest.pt" (
    echo ⚠️  WARNING: Model file 'plant_disease_model_1_latest.pt' not found!
    echo    Please download it from the provided link and place it in this directory.
    echo    The app will not work without the model file.
    echo.
)

echo.
echo ✅ Setup complete!
echo.
echo 🚀 To run the application:
echo    1. Activate the virtual environment: venv\Scripts\activate
echo    2. Run the app: python app.py
echo    3. Open your browser to: http://127.0.0.1:5000
echo.
echo 📝 Note: Make sure you have downloaded the model file before running!
echo.
pause

