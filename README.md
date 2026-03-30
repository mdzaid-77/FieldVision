# AgriVision - Plant Disease Detection System

A web application for detecting plant diseases from leaf images using deep learning.

## Features

- Upload plant leaf images
- Real-time disease detection using CNN
- Detailed analysis reports with treatment recommendations
- Responsive web interface

## Setup Instructions

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Train the Model

First, download the PlantVillage dataset from [GitHub](https://github.com/spMohanty/PlantVillage-Dataset).

Organize the dataset as follows:
```
Dataset/
  train/
    Tomato___Bacterial_spot/
    Tomato___Early_blight/
    Tomato___healthy/
    Tomato___Late_blight/
    Tomato___Leaf_Mold/
    Tomato___Septoria_leaf_spot/
    Tomato___Spider_mites Two-spotted_spider_mite/
    Tomato___Target_Spot/
    Tomato___Tomato_mosaic_virus/
    Tomato___Tomato_Yellow_Leaf_Curl_Virus/
  val/ (same structure as train)
```

Run the training script:
```bash
python train_model.py
```

This will create a `model.h5` file.

### 3. Run the Application

Start the Flask backend:
```bash
python app.py
```

Open `INDEX.html` in your browser, or serve the frontend separately.

The backend runs on `http://localhost:5000`.

## Supported Diseases

- Bacterial Spot
- Early Blight
- Healthy
- Late Blight
- Leaf Mold
- Septoria Leaf Spot
- Target Spot
- Tomato Yellow Leaf Curl Virus
- Tomato Mosaic Virus
- Two Spotted Spider Mite

## Technologies Used

- Frontend: HTML, CSS, JavaScript
- Backend: Flask, TensorFlow
- Model: Convolutional Neural Network (CNN)