# Plant Disease Detection

A modern web application for detecting plant diseases using deep learning and convolutional neural networks. This project uses PyTorch to classify leaf images into 39 different disease categories.

## 🌟 Features

- **AI-Powered Detection**: Uses CNN to detect diseases in plant leaves
- **Modern UI**: Clean, responsive interface with drag-and-drop image upload
- **Real-time Results**: Fast disease detection with confidence scores
- **Supplement Recommendations**: Suggests appropriate supplements and fertilizers
- **39 Disease Categories**: Supports detection for multiple fruits and vegetables

## 🚀 Quick Start

### For Mac (including M4/M-series chips)

1. **Navigate to the Flask Deployed App directory:**
   ```bash
   cd "Flask Deployed App"
   ```

2. **Run the setup script:**
   ```bash
   ./setup_mac.sh
   ```

3. **Activate the virtual environment:**
   ```bash
   source venv/bin/activate
   ```

4. **Download the model file:**
   - Download `plant_disease_model_1_latest.pt` from the provided link
   - Place it in the `Flask Deployed App` directory

5. **Run the application:**
   ```bash
   python app.py
   ```

6. **Open your browser:**
   - Navigate to `http://127.0.0.1:5000`

### For Windows

1. **Navigate to the Flask Deployed App directory:**
   ```cmd
   cd "Flask Deployed App"
   ```

2. **Run the setup script:**
   ```cmd
   setup_windows.bat
   ```

3. **Activate the virtual environment:**
   ```cmd
   venv\Scripts\activate
   ```

4. **Download the model file:**
   - Download `plant_disease_model_1_latest.pt` from the provided link
   - Place it in the `Flask Deployed App` directory

5. **Run the application:**
   ```cmd
   python app.py
   ```

6. **Open your browser:**
   - Navigate to `http://127.0.0.1:5000`

## 📋 Requirements

- Python 3.9 or later (Python 3.10 recommended for Mac)
- PyTorch (CPU version included in requirements.txt)
- Flask
- PIL/Pillow
- pandas
- numpy

All dependencies are listed in `Flask Deployed App/requirements.txt`

## 🧪 Testing

Test images are available in the `test_images/` folder. Each image is named with its corresponding disease, so you can verify the model's accuracy.

Example test images:
- `apple_healthy.JPG`
- `tomato_bacterial_spot.JPG`
- `potato_early_blight.JPG`

## 📁 Project Structure

```
Plant-Disease-Detection-main/
├── Flask Deployed App/
│   ├── app.py                 # Main Flask application
│   ├── CNN.py                 # CNN model definition
│   ├── requirements.txt       # Python dependencies
│   ├── setup_mac.sh          # Mac setup script
│   ├── setup_windows.bat     # Windows setup script
│   ├── static/
│   │   ├── css/              # Modern theme CSS
│   │   ├── js/               # UI JavaScript
│   │   └── uploads/          # Uploaded images
│   └── templates/            # HTML templates
├── Model/                     # Model training code
├── test_images/               # Test images
└── README.md                  # This file
```

## 🎨 What I Changed

### UI Modernization
- **New Color Palette**: Implemented light green (#B7E4C7), cream (#FFF7E1), and brownish-cream (#D8C3A5) theme
- **Modern Layout**: Clean, centered container with card-based components
- **Responsive Design**: Fully responsive for desktop and mobile devices
- **Animations**: Added subtle fade-in, hover effects, and smooth transitions

### Enhanced User Experience
- **Drag & Drop Upload**: Intuitive drag-and-drop image upload interface
- **File Preview**: Real-time image preview before submission
- **Loading States**: Animated loading spinner and skeleton cards during prediction
- **Async API**: New `/api/predict` endpoint for asynchronous predictions with better UX
- **Progress Indicators**: Visual feedback during disease detection

### Code Improvements
- **Security**: Added secure filename handling using `werkzeug.utils.secure_filename`
- **Error Handling**: Improved error handling in API endpoints
- **Code Organization**: Separated CSS and JavaScript into dedicated files
- **Accessibility**: Added ARIA labels and screen reader support

### Credits Update
- Removed all visible references to original authors
- Added student credits: Yogesh Kumar (Reg. No: 2427030798) & Hemant Mahala (Reg. No: 2427030803)
- Updated footer and contact pages with academic submission information

## 🔧 Technical Details

- **Framework**: Flask (Python web framework)
- **Deep Learning**: PyTorch with CNN architecture
- **Model**: Pre-trained CNN with 39 output classes
- **Frontend**: Modern HTML5, CSS3, and vanilla JavaScript
- **Styling**: Custom CSS with CSS variables for theming

## 📝 Notes

- **Model File**: The application requires `plant_disease_model_1_latest.pt` to function. This file must be downloaded separately and placed in the `Flask Deployed App` directory.
- **License**: Original license retained as per requirements.
- **Academic Use**: This project has been modified for academic submission purposes.

## 👥 Credits

Modified for academic submission by:
- **Yogesh Kumar** — Reg. No: 2427030798
- **Hemant Mahala** — Reg. No: 2427030803

## 🔄 Reverting to Original

To revert to the original version, switch to the main branch:
```bash
git checkout main
```

## 📚 Additional Resources

- Test images are located in the `test_images/` folder
- Model training code and documentation are in the `Model/` folder
- Demo images are available in the `demo_images/` folder

---

**Note**: This is a local demo application for academic purposes. For production use, additional security measures and optimizations would be recommended.
