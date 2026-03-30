// ============================================
// DISEASE DETECTION SYSTEM
// ============================================

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ App loaded - initializing disease detection system');
    initializeApp();
});

// Disease data
const diseases = [
    {
        name: "Healthy",
        confidence: "95%",
        severity: "None",
        causes: "No disease detected. The leaf appears healthy.",
        treatment: "No treatment required. Continue normal care.",
        prevention: "Maintain proper watering, fertilization, and pest control practices."
    },
    {
        name: "Early Blight",
        confidence: "87%",
        severity: "Moderate",
        causes: "Caused by the fungus Alternaria solani. Favors warm, humid conditions.",
        treatment: "Apply fungicides like copper-based products. Remove affected leaves.",
        prevention: "Ensure good air circulation, avoid overhead watering, rotate crops."
    },
    {
        name: "Late Blight",
        confidence: "92%",
        severity: "High",
        causes: "Caused by Phytophthora infestans. Thrives in cool, wet weather.",
        treatment: "Use fungicides immediately. Remove and destroy infected plants.",
        prevention: "Plant resistant varieties, improve drainage, space plants properly."
    },
    {
        name: "Bacterial Spot",
        confidence: "78%",
        severity: "Moderate",
        causes: "Caused by bacteria Xanthomonas. Spread by water and insects.",
        treatment: "Apply copper-based bactericides. Prune affected areas.",
        prevention: "Avoid overhead watering, use disease-free seeds, rotate crops."
    },
    {
        name: "Leaf Mold",
        confidence: "83%",
        severity: "Low to Moderate",
        causes: "Caused by fungus Cladosporium. Common in greenhouses with high humidity.",
        treatment: "Improve ventilation. Apply fungicides if necessary.",
        prevention: "Reduce humidity, ensure good air circulation, avoid wetting leaves."
    },
    {
        name: "Septoria Leaf Spot",
        confidence: "85%",
        severity: "Moderate",
        causes: "Caused by Septoria lycopersici fungus. Spread by wind and water.",
        treatment: "Remove infected leaves. Apply fungicides.",
        prevention: "Mulch around plants, avoid working with wet plants, rotate crops."
    },
    {
        name: "Powdery Mildew",
        confidence: "90%",
        severity: "Low to Moderate",
        causes: "Caused by various fungi. Thrives in dry conditions with high humidity.",
        treatment: "Apply sulfur-based fungicides. Improve air circulation.",
        prevention: "Plant in sunny locations, avoid overhead watering, prune for airflow."
    },
    {
        name: "Leaf Rust",
        confidence: "88%",
        severity: "Moderate",
        causes: "Caused by rust fungi. Spread by wind-borne spores.",
        treatment: "Remove infected leaves. Apply fungicides.",
        prevention: "Plant resistant varieties, ensure good air circulation, avoid wetting leaves."
    },
    {
        name: "Nutrient Deficiency / Stress",
        confidence: "76%",
        severity: "Variable",
        causes: "Lack of essential nutrients or environmental stress factors.",
        treatment: "Test soil and apply appropriate fertilizers. Address stress factors.",
        prevention: "Regular soil testing, proper fertilization schedule, monitor plant health."
    }
];


// DOM elements - will be initialized in initializeApp()
let imageUpload, uploadLabel, imagePreview, previewImg, analyzeBtn, resetBtn, resultsSection;
let diseaseName, confidence, severity, causes, treatment, prevention, uploadArea;
let currentFile = null;

// Initialize app after page load
function initializeApp() {
    console.log('📋 initializeApp() called');
    
    // Get DOM elements from the app container
    imageUpload = document.getElementById('image-upload');
    uploadLabel = document.getElementById('upload-label');
    imagePreview = document.getElementById('image-preview');
    previewImg = document.getElementById('preview-img');
    analyzeBtn = document.getElementById('analyze-btn');
    resetBtn = document.getElementById('reset-btn');
    resultsSection = document.getElementById('results-section');
    diseaseName = document.getElementById('disease-name');
    confidence = document.getElementById('confidence');
    severity = document.getElementById('severity');
    causes = document.getElementById('causes');
    treatment = document.getElementById('treatment');
    prevention = document.getElementById('prevention');
    
    console.log('✓ imageUpload:', !!imageUpload);
    console.log('✓ analyzeBtn:', !!analyzeBtn);
    console.log('✓ resetBtn:', !!resetBtn);
    
    // Set up event listeners for the disease prediction app
    if (imageUpload) {
        console.log('✓ Adding change listener to image upload');
        imageUpload.addEventListener('change', handleImageUpload);
        
        // Fix for selecting the same file twice
        imageUpload.addEventListener('click', (e) => {
            e.target.value = '';
        });
    }
    
    if (resetBtn) {
        console.log('✓ Adding click listener to reset button');
        resetBtn.addEventListener('click', resetForm);
    }
    
    if (analyzeBtn) {
        console.log('✓ Adding click listener to analyze button');
        analyzeBtn.addEventListener('click', analyzeImage);
    }
    
    // Set up drag and drop
    setupDragAndDrop();
    
    console.log('✓ App initialization complete');
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        currentFile = file;
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadLabel.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
}

// Drag and drop functionality
function setupDragAndDrop() {
    uploadArea = document.getElementById('upload-area');
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadLabel.style.backgroundColor = '#f0f8f0';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadLabel.style.backgroundColor = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadLabel.style.backgroundColor = '';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            currentFile = file;
            const reader = new FileReader();
            reader.onload = function(evt) {
                previewImg.src = evt.target.result;
                imagePreview.style.display = 'block';
                uploadLabel.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
}

// Analyze image
function analyzeImage() {
    // Get DOM elements (in case they weren't cached)
    analyzeBtn = document.getElementById('analyze-btn');
    resultsSection = document.getElementById('results-section');
    diseaseName = document.getElementById('disease-name');
    confidence = document.getElementById('confidence');
    severity = document.getElementById('severity');
    causes = document.getElementById('causes');
    treatment = document.getElementById('treatment');
    prevention = document.getElementById('prevention');
    
    // Simulate analysis delay
    analyzeBtn.textContent = 'Analyzing...';
    analyzeBtn.disabled = true;

    // Get the uploaded file
    const file = currentFile;
    if (!file) {
        alert('Please select an image first.');
        analyzeBtn.textContent = 'Analyze Image';
        analyzeBtn.disabled = false;
        return;
    }

    // Create FormData to send the image
    const formData = new FormData();
    formData.append('image', file);

    // Send to backend
    fetch('http://localhost:5000/predict', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            // Hide results section for non-leaf images
            resultsSection.style.display = 'none';
            resultsSection.classList.remove('error-state');
            
            // Show error alert to user
            alert(data.error);
        } else {
            // Remove error class if it exists
            resultsSection.classList.remove('error-state');
            
            // Update results
            diseaseName.textContent = data.name;
            confidence.textContent = data.confidence;
            severity.textContent = data.severity;
            causes.textContent = data.causes;
            treatment.textContent = data.treatment;
            prevention.textContent = data.prevention;

            // Show results section only for valid leaf images
            resultsSection.style.display = 'block';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to analyze image. Make sure the backend is running.');
    })
    .finally(() => {
        analyzeBtn.textContent = 'Analyze Image';
        analyzeBtn.disabled = false;
    });
}

// Reset form function
function resetForm() {
    
    // Clear the file input and current file
    imageUpload.value = '';
    currentFile = null;
    
    // Hide image preview
    imagePreview.style.display = 'none';
    
    // Show upload label
    uploadLabel.style.display = 'block';
    
    // Hide results section
    resultsSection.style.display = 'none';
    
    // Clear all result fields
    diseaseName.textContent = '';
    confidence.textContent = '';
    severity.textContent = '';
    causes.textContent = '';
    treatment.textContent = '';
    prevention.textContent = '';
}