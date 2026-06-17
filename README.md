# Fashion AI — Full Stack Application

AI-powered fashion recommendation system with skin tone detection, body type analysis, and personal styling.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, react-hot-toast |
| Backend | Python Flask, Flask-JWT-Extended, Flask-CORS |
| Database | MongoDB Atlas |
| Storage | Cloudinary |
| AI / CV | MediaPipe, OpenCV, NumPy |

---

## Project Structure

```
fashion-ai-app/
├── backend/
│   ├── app.py                  # Flask entry point
│   ├── requirements.txt
│   ├── .env                    # Environment variables
│   ├── config/
│   │   ├── database.py         # MongoDB connection
│   │   └── cloudinary_config.py
│   ├── models/
│   │   ├── user_model.py
│   │   └── result_model.py
│   ├── services/
│   │   ├── skin_tone_service.py   # AI skin analysis
│   │   ├── body_type_service.py   # AI pose/body analysis
│   │   └── styling_service.py     # Recommendation engine
│   ├── routes/
│   │   ├── auth_routes.py
│   │   ├── skin_tone_routes.py
│   │   ├── body_type_routes.py
│   │   ├── styling_routes.py
│   │   └── admin_routes.py
│   └── middleware/
│       └── auth_middleware.py
│
└── frontend/
    ├── public/index.html
    ├── .env
    ├── package.json
    └── src/
        ├── App.js
        ├── index.js
        ├── context/AuthContext.js
        ├── services/api.js
        ├── routes/AppRoutes.js
        ├── styles/global.css
        ├── components/
        │   └── Common/
        │       ├── Navbar.js
        │       ├── ImageUploader.js
        │       ├── GenderSelector.js
        │       ├── StepIndicator.js
        │       └── LoadingScreen.js
        └── pages/
            ├── LoginPage.js
            ├── RegisterPage.js
            ├── DashboardPage.js
            ├── SkinTonePage.js
            ├── BodyTypePage.js
            ├── StylingPage.js
            ├── HistoryPage.js
            └── AdminPage.js
```

---

## Setup & Installation

### Prerequisites

- **Python 3.10+**
- **Node.js 18+**
- **pip** and **npm**

---

### 1. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python app.py
```

Backend runs at: `http://localhost:5000`

> **Note on MediaPipe:** If `mediapipe` install fails on your system, try:
> ```bash
> pip install mediapipe --pre
> ```

---

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Environment Variables

### Backend (`backend/.env`) — already configured:

```env
MONGO_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET_KEY=your_jwt_secret
PORT=5000
```

### Frontend (`frontend/.env`) — already configured:

```env
REACT_APP_API_URL=http://localhost:5000
```

---

## Creating an Admin Account

Register normally at `/register`, then run this one-time script to promote yourself to admin:

```python
# run from backend/ with venv active
from config.database import get_collection
get_collection("users").update_one(
    {"email": "your@email.com"},
    {"$set": {"role": "admin"}}
)
print("Done — user is now admin.")
```

Or run it directly:

```bash
cd backend
python -c "
from config.database import get_collection
get_collection('users').update_one({'email': 'your@email.com'}, {'\$set': {'role': 'admin'}})
print('Done')
"
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login → returns JWT token |
| GET | `/auth/me` | Get current user (auth required) |

### Skin Tone
| Method | Endpoint | Description |
|---|---|---|
| POST | `/skin-tone/analyze` | Analyze skin tone from image |
| GET | `/skin-tone/history` | Get user's skin tone history |

### Body Type
| Method | Endpoint | Description |
|---|---|---|
| POST | `/body-type/analyze` | Analyze body type from full-body image |
| GET | `/body-type/history` | Get user's body type history |

### Styling
| Method | Endpoint | Description |
|---|---|---|
| POST | `/styling/analyze` | Get personalized styling recommendations |
| GET | `/styling/history` | Get user's styling history |
| GET | `/styling/occasions` | List all available occasions |

### Admin (admin JWT required)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | List all users |
| GET | `/admin/results` | All analysis results |
| GET | `/admin/stats` | System statistics |

---

## AI Features

### Skin Tone Detection
- Uses **MediaPipe Face Detection** to locate and crop the face from any photo
- Extracts dominant skin color using HSV masking in the facial region
- Maps LAB color space L-channel luminance to 7 tone categories: Fair, Light, Medium, Olive, Tan, Deep, Dark
- Returns gender-specific color palette recommendations (6 colors)

### Body Type Detection
- Uses **MediaPipe Pose** with 33 body landmarks
- Validates full-body visibility (requires head, shoulders, hips, and ankles to be visible)
- Calculates shoulder and hip widths from landmark coordinates
- Female types: Hourglass, Rectangle, Triangle, Inverted Triangle, Oval
- Male types: Rectangle, Triangle, Inverted Triangle, Oval, Trapezoid

### Personal Styling Engine
- Combines skin tone + body type + gender + occasion
- Queries a structured fashion dataset with 6 occasions × all body types × both genders
- Returns: recommended outfits, color palette, accessories, footwear, and styling tips

---

## Production Deployment

### Backend (e.g. Render, Railway, Fly.io)

```bash
# Add a Procfile:
echo "web: python app.py" > Procfile

# Set environment variables in your hosting dashboard
# Set FLASK_DEBUG=False for production
```

### Frontend (e.g. Vercel, Netlify)

```bash
# Build for production
npm run build

# Update .env for production:
REACT_APP_API_URL=https://your-backend-url.com
```

---

## Troubleshooting

| Issue | Solution |
|---|---|
| `mediapipe` install error | Try `pip install mediapipe --pre` or use Python 3.10 |
| `opencv-python-headless` error | Use `pip install opencv-python` instead |
| CORS errors | Ensure Flask CORS is running and `REACT_APP_API_URL` is correct |
| MongoDB connection fail | Check your IP is whitelisted in MongoDB Atlas Network Access |
| Body type returns error | Ensure the image shows full body head-to-feet with good lighting |
| Face not detected | Use a well-lit, forward-facing portrait photo |

---

## License

MIT — free to use and modify.
