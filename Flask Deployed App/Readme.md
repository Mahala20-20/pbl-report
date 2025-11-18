# Plant Disease Detection - Flask Application

## 🌟 Quick Start Guide

### Prerequisites
- Python 3.9 or later (Python 3.10 recommended for Mac)
- Model file: `plant_disease_model_1_latest.pt` (must be downloaded separately)

### Setup Instructions

#### For Mac (including M4/M-series chips):
1. Run the setup script:
   ```bash
   ./setup_mac.sh
   ```

2. Activate virtual environment:
   ```bash
   source venv/bin/activate
   ```

3. Ensure model file is present:
   - Download `plant_disease_model_1_latest.pt` and place it in this directory

4. Run the application:
   ```bash
   python app.py
   ```

#### For Windows:
1. Run the setup script:
   ```cmd
   setup_windows.bat
   ```

2. Activate virtual environment:
   ```cmd
   venv\Scripts\activate
   ```

3. Ensure model file is present:
   - Download `plant_disease_model_1_latest.pt` and place it in this directory

4. Run the application:
   ```cmd
   python app.py
   ```

### Manual Setup (Alternative)

If the setup scripts don't work, follow these steps:

1. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

2. **Activate virtual environment:**
   - Mac/Linux: `source venv/bin/activate`
   - Windows: `venv\Scripts\activate`

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Download model file:**
   - Place `plant_disease_model_1_latest.pt` in this directory

5. **Run the application:**
   ```bash
   python app.py
   ```

## 📋 Requirements

All dependencies are listed in `requirements.txt`. Key packages include:
- Flask
- PyTorch (CPU version)
- Pillow
- pandas
- numpy

## 🎯 Usage

1. Start the application (see setup instructions above)
2. Open your browser to `http://127.0.0.1:5000`
3. Navigate to the "Detect" page
4. Upload a plant leaf image (drag & drop or browse)
5. Click "Detect Disease" to get results

## 🔧 API Endpoints

- `GET /` - Home page
- `GET /index` - Disease detection page
- `POST /api/predict` - Async API endpoint (returns JSON)
- `POST /submit` - Legacy form submission (server-side rendering)
- `GET /market` - Supplements marketplace
- `GET /contact` - Contact/About page

## 📝 Important Notes

- **Model File**: The application requires `plant_disease_model_1_latest.pt` to function. This file must be downloaded separately.
- **Model Name**: If you change the model filename, update the model loading path in `app.py` (line 16).
- **Port**: The app runs on port 5000 by default. Change in `app.py` if needed.
- **Debug Mode**: Currently set to `debug=True` for development. Set to `False` for production.

## 🧪 Testing

Test images are available in the `../test_images/` folder. Each image is named with its corresponding disease for easy verification.

## 🎨 UI Features

- Modern, responsive design with drag-and-drop upload
- Real-time image preview
- Loading animations during prediction
- Confidence scores for predictions
- Supplement recommendations

## 👥 Credits

Modified for academic submission by:
- **Yogesh Kumar** — Reg. No: 2427030798
- **Hemant Mahala** — Reg. No: 2427030803

---

**Note**: This is a local demo application for academic purposes.
