# Modernize UI and prepare project for academic submission

## Summary

This PR modernizes the Plant Disease Detection application UI with a clean, responsive design and prepares it for academic submission. All visible author credits have been removed and replaced with student information.

## Changes

### UI Modernization
- **Modern Theme**: Implemented light green (#B7E4C7), cream (#FFF7E1), and brownish-cream (#D8C3A5) color palette
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Animations**: Added subtle fade-in animations, hover effects, and smooth transitions
- **Card-based Layout**: Clean, modern card components with soft shadows and rounded corners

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

### Setup & Documentation
- Added setup scripts for Mac (`setup_mac.sh`) and Windows (`setup_windows.bat`)
- Updated README files with clear run instructions
- Added "What I Changed" section documenting all improvements

## Testing Steps

1. **Setup**:
   - Run `./setup_mac.sh` (Mac) or `setup_windows.bat` (Windows)
   - Download model file `plant_disease_model_1_latest.pt` and place in `Flask Deployed App/` directory

2. **Run Application**:
   - Activate virtual environment: `source venv/bin/activate` (Mac) or `venv\Scripts\activate` (Windows)
   - Run: `python app.py`
   - Open browser to `http://127.0.0.1:5000`

3. **Test Features**:
   - Test drag-and-drop upload on the Detect page
   - Verify file preview appears
   - Check loading animation during prediction
   - Verify results display with confidence scores
   - Test responsive design by resizing browser
   - Verify all author references removed

4. **Test API**:
   - Test `/api/predict` endpoint with POST request
   - Verify JSON response includes confidence scores
   - Test fallback `/submit` endpoint still works

## Files Changed

- `Flask Deployed App/templates/base.html` - Complete rewrite with modern header/footer
- `Flask Deployed App/templates/index.html` - Modern drag-drop upload interface
- `Flask Deployed App/templates/submit.html` - Updated result display
- `Flask Deployed App/templates/home.html` - Grid layout for plant categories
- `Flask Deployed App/templates/contact-us.html` - Removed author info, added student credits
- `Flask Deployed App/templates/market.html` - Modern card-based supplement display
- `Flask Deployed App/static/css/theme.css` - New theme styles
- `Flask Deployed App/static/css/animations.css` - Animation keyframes
- `Flask Deployed App/static/js/ui.js` - UI interactions and API integration
- `Flask Deployed App/app.py` - Added `/api/predict` endpoint, improved security
- `Flask Deployed App/setup_mac.sh` - Mac setup script
- `Flask Deployed App/setup_windows.bat` - Windows setup script
- `README.md` - Updated with new instructions and change log
- `Flask Deployed App/Readme.md` - Updated setup instructions

## Notes

- Original LICENSE file was not present, so no removal was needed
- All functionality preserved while modernizing UI
- Backward compatibility maintained for `/submit` endpoint
- Model file must be downloaded separately before running

---

**Branch**: `ui/modernize-yogesh-hemant`  
**Ready for Review**: ✅

