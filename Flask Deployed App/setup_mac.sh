#!/bin/bash

# Setup script for Mac (including M4/M-series chips)
# This script creates a Python virtual environment and installs dependencies

echo "🌿 Plant Disease Detection - Mac Setup Script 🌿"
echo "================================================"
echo ""

# Check if Python 3.10+ is available
if ! command -v python3.10 &> /dev/null; then
    echo "⚠️  Python 3.10 not found. Checking for python3..."
    if ! command -v python3 &> /dev/null; then
        echo "❌ Python 3 is not installed. Please install Python 3.10 or later."
        exit 1
    fi
    PYTHON_CMD=python3
else
    PYTHON_CMD=python3.10
fi

echo "✅ Using Python: $($PYTHON_CMD --version)"
echo ""

# Navigate to script directory
cd "$(dirname "$0")"

# Create virtual environment
echo "📦 Creating virtual environment..."
$PYTHON_CMD -m venv venv

# Activate virtual environment
echo "🔌 Activating virtual environment..."
source venv/bin/activate

# Upgrade pip
echo "⬆️  Upgrading pip..."
pip install --upgrade pip

# Check if running on Apple Silicon (M1/M2/M3/M4)
ARCH=$(uname -m)
if [ "$ARCH" = "arm64" ]; then
    echo "🍎 Detected Apple Silicon (M-series chip)"
    echo "📝 Note: PyTorch installation for Apple Silicon..."
    echo "   For best performance on M-series chips, you may want to use:"
    echo "   pip install torch torchvision torchaudio"
    echo ""
    echo "   However, the original model was trained with CPU PyTorch."
    echo "   Installing standard PyTorch CPU version for compatibility..."
fi

# Install dependencies
echo "📥 Installing dependencies from requirements.txt..."
pip install -r requirements.txt

# Check if model file exists
if [ ! -f "plant_disease_model_1_latest.pt" ]; then
    echo ""
    echo "⚠️  WARNING: Model file 'plant_disease_model_1_latest.pt' not found!"
    echo "   Please download it from the provided link and place it in this directory."
    echo "   The app will not work without the model file."
    echo ""
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 To run the application:"
echo "   1. Activate the virtual environment: source venv/bin/activate"
echo "   2. Run the app: python app.py"
echo "   3. Open your browser to: http://127.0.0.1:5000"
echo ""
echo "📝 Note: Make sure you have downloaded the model file before running!"
echo ""

