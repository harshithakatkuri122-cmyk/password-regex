# Password Strength Checker - Setup Guide

## Project Overview
A minimal React + Vite application with a password strength checker component that uses regular expressions to validate password requirements.

## Environment Setup (Already Completed)

### 1. **Created React + Vite Project**
```bash
npx create-vite@latest . --template react
```

### 2. **Installed Dependencies**
```bash
npm install
```

### 3. **Dev Server Running**
The development server is currently running on:
```
http://localhost:5173/
```

## Project Structure
```
password-regex/
├── src/
│   ├── App.jsx                      # Main app component
│   ├── PasswordStrengthChecker.jsx   # Password checker component
│   ├── main.jsx                     # App entry point
│   ├── App.css                      # Styles
│   └── index.css                    # Global styles
├── index.html                       # HTML template
├── package.json                     # Dependencies
├── vite.config.js                   # Vite configuration
└── public/                          # Static assets
```

## Component: PasswordStrengthChecker

### Features
- **Real-time validation** using regex patterns
- **Password strength scoring** (1-5 points)
- **Dynamic strength levels**: Weak, Fair, Good, Strong
- **Live feedback** on password requirements

### Validation Rules (Regex)

| Rule | Pattern | Requirement |
|------|---------|-------------|
| Length | `/.{8,}/` | Minimum 8 characters |
| Uppercase | `/[A-Z]/` | At least one uppercase letter |
| Lowercase | `/[a-z]/` | At least one lowercase letter |
| Number | `/\d/` | At least one digit |
| Special | `/[!@#$%^&*()_+\-=\[\]{};:'",.<>?\/\\|`~]/` | At least one special character |

### Strength Levels
- **Score 0-2**: Weak
- **Score 3**: Fair
- **Score 4**: Good
- **Score 5**: Strong

## Running the Project

### Development Mode
The dev server is already running. To manually start:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## How to Use

1. **Enter a password** in the input field
2. **View real-time validation**:
   - Length ✓/✗
   - Uppercase ✓/✗
   - Lowercase ✓/✗
   - Number ✓/✗
   - Special ✓/✗
3. **Check the strength level** displayed above the checks

## Key Implementation Details

### useState Hooks
```javascript
const [password, setPassword] = useState('');
const [strength, setStrength] = useState(null);
```

### Regex Patterns Object
```javascript
const patterns = {
  length: /.{8,}/,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /\d/,
  special: /[!@#$%^&*()_+\-=\[\]{};:'",.<>?\/\\|`~]/
};
```

### Strength Calculation Function
- Tests each pattern against the password
- Increments score for each matched pattern
- Determines strength level based on score
- Returns detailed feedback with checks array

## Dependencies

- **React 19.x** - UI library
- **Vite 8.x** - Build tool
- **React DOM 19.x** - DOM rendering

## File Locations

- Main Component: [src/PasswordStrengthChecker.jsx](src/PasswordStrengthChecker.jsx)
- App Component: [src/App.jsx](src/App.jsx)
- Configuration: [vite.config.js](vite.config.js)

## Troubleshooting

### Dev Server Not Running
```bash
npm run dev
```

### Port Already in Use
Vite will use the next available port. Check terminal output for the URL.

### Changes Not Updating
Hot Module Replacement (HMR) is enabled by default. Save files to see changes automatically.

### Dependencies Issues
```bash
rm -rf node_modules
npm install
```

## Next Steps

To extend this project:
1. Add CSS styling for better UI
2. Implement password generation feature
3. Add password visibility toggle
4. Export password strength data
5. Add password history tracking

---

**Project Status**: ✅ Ready for development
**Dev Server**: ✅ Running on http://localhost:5173/
