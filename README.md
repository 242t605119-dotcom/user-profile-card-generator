# User Profile Card Generator

A full-stack web application that allows users to create a profile card by entering their name, bio, and image URL.

## Features

- Create a profile using a form.
- Send data to the Flask backend using POST requests.
- Validate required fields.
- Limit bio length to 200 characters.
- Accept only HTTPS image URLs.
- Display a styled profile card.
- Show success and error messages.
- Safely display user input using JavaScript textContent.

## Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask

## Project Structure

```text
user-profile-card-generator/
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    ├── script.js
    └── photos.jpeg
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/242t605119-dotcom/user-profile-card-generator.git
```

### 2. Open the project folder

```bash
cd user-profile-card-generator
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in browser

Visit http://127.0.0.1:5000

## Validation

- All fields are required.
- Bio must not exceed 200 characters.
- Image URL must start with https://.
- Invalid requests return HTTP 400.

## Testing

Test with valid and invalid inputs, including HTML text such as `<b>hello</b>` to verify that it is displayed safely as plain text.

## GitHub Repository

https://github.com/242t605119-dotcom/user-profile-card-generator
