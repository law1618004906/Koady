# Koady - User Profile UI

A modern, responsive user profile management interface built with vanilla HTML, CSS, and JavaScript.

## Features

### 📝 Profile Management
- **View Mode**: Display user profile information in a clean, organized layout
- **Edit Mode**: Easily update profile details with an intuitive form interface
- **Real-time Validation**: Instant feedback on form inputs with helpful error messages
- **Success Notifications**: Visual confirmation when changes are saved

### 🖼️ Profile Picture
- **Upload Support**: Click on the profile picture to upload a new image
- **Image Validation**: Automatic validation for file type and size (max 5MB)
- **Live Preview**: See your new profile picture immediately after upload
- **Hover Effect**: Interactive overlay indicating the picture can be changed

### 📱 Responsive Design
- **Mobile-First**: Fully responsive layout that works on all devices
- **Adaptive UI**: Form elements and buttons adjust to screen size
- **Touch-Friendly**: Optimized for both desktop and mobile interactions

### ✨ User Experience
- **Beautiful Gradient Design**: Modern purple gradient theme
- **Smooth Animations**: Slide-in effects and transitions for a polished feel
- **Character Counter**: Bio field includes a live character count (500 max)
- **Smart Validation**:
  - Required fields (Name, Email)
  - Email format validation
  - Phone number format validation
  - URL validation for website field

## Profile Fields

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| Full Name | Text | Yes | Minimum 2 characters |
| Email | Email | Yes | Valid email format |
| Phone | Tel | No | Valid phone format (if provided) |
| Location | Text | No | None |
| Bio | Textarea | No | Maximum 500 characters |
| Website | URL | No | Valid URL format (if provided) |

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: A local web server for development

### Running the Application

#### Option 1: Direct File Access
Simply open `index.html` in your web browser:
```bash
open index.html
```

#### Option 2: Local Web Server (Recommended)
Using Python:
```bash
python3 -m http.server 8000
```

Using Node.js:
```bash
npx http-server
```

Then navigate to `http://localhost:8000/index.html`

## Project Structure

```
Koady/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # Application logic and interactivity
└── README.md       # This file
```

## File Descriptions

### index.html
Contains the semantic HTML structure with:
- Header section with branding
- Profile picture upload component
- View mode for displaying profile information
- Edit mode form with all input fields
- Success message notification

### styles.css
Implements the visual design including:
- Modern gradient color scheme
- Responsive layout with mobile breakpoints
- Button styles and hover effects
- Form styling with focus states
- Smooth animations and transitions
- Profile picture overlay effect

### script.js
Handles all application functionality:
- User data management (simulated local storage)
- Mode switching (view/edit)
- Form validation with real-time feedback
- Profile picture upload and preview
- Character counting for bio field
- Success message display
- Event handling for all user interactions

## Usage Guide

### Viewing Your Profile
- The page loads in view mode displaying all profile information
- Each field is clearly labeled with its corresponding value
- Empty optional fields show "Not provided"

### Editing Your Profile
1. Click the "Edit Profile" button
2. Modify any fields you wish to update
3. Real-time validation provides immediate feedback
4. Click "Save Changes" to commit your updates
5. Click "Cancel" to discard changes and return to view mode

### Changing Profile Picture
1. Click on the profile picture or hover over it
2. Select an image file from your device (max 5MB)
3. The new picture is displayed immediately
4. A success message confirms the update

### Form Validation
- **Name**: Must be at least 2 characters
- **Email**: Must be a valid email format (e.g., user@example.com)
- **Phone**: Must contain valid phone characters and be at least 10 digits
- **Bio**: Cannot exceed 500 characters
- **Website**: Must be a valid URL (e.g., https://example.com)

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Changing Colors
Edit the gradient colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modifying Default User Data
Update the `userData` object in `script.js`:
```javascript
let userData = {
    name: 'Your Name',
    email: 'your.email@example.com',
    // ... other fields
};
```

### Adding New Fields
1. Add HTML in both view and edit modes in `index.html`
2. Add corresponding display and input variables in `script.js`
3. Update the `updateDisplay()` and `populateEditForm()` functions
4. Add validation logic if needed

## Future Enhancements

Potential features for future development:
- Backend integration for persistent data storage
- Password change functionality
- Two-factor authentication setup
- Social media profile links
- Account deletion option
- Profile visibility settings
- Multiple profile picture support
- Avatar generation/selection
- Export profile data
- Dark mode toggle

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox, gradients, and animations
- **Vanilla JavaScript**: No frameworks or libraries required
- **Local Storage Ready**: Easy to integrate with localStorage or backend API

### Performance
- Lightweight: Total size < 20KB
- No external dependencies
- Fast load time
- Smooth 60fps animations

### Accessibility
- Semantic HTML structure
- Proper label associations
- Keyboard navigation support
- Focus indicators
- ARIA-compatible

## Development Notes

### Data Persistence
Currently, the application stores user data in a JavaScript object. In a production environment, you would:
1. Connect to a backend API
2. Use localStorage for client-side persistence
3. Implement proper authentication
4. Add data encryption for sensitive information

### Security Considerations
For production use, implement:
- Input sanitization to prevent XSS attacks
- CSRF protection
- Secure file upload handling
- Content Security Policy headers
- HTTPS enforcement

## License

This project is part of the Koady application suite.

## Author

Created with care for the Koady user profile system.

---

**Note**: This is a frontend demonstration. For production use, integrate with a secure backend API for data persistence and user authentication.
