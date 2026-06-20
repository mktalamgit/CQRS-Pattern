# CQRS Pattern React Frontend

This is a React.js frontend application for the CQRS Pattern Sample Application.

## Features

- Product listing with real-time updates
- Create new products
- Edit existing products
- Delete products
- Product statistics dashboard
- Responsive design with Bootstrap
- Error handling and validation

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

The application will run on `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## API Configuration

The API endpoint is configured in `src/App.js`:

```javascript
const API_URL = 'https://localhost:7000/api/products';
```

Update this to match your backend API URL.

## Project Structure

```
src/
├── components/
│   ├── ProductForm.js       # Product form component
│   ├── ProductList.js       # Product list display
│   └── ...
├── App.js                    # Main app component
├── index.js                  # Entry point
└── styles/
```

## Technologies

- React 18
- Bootstrap 5
- React Bootstrap
- Axios (for HTTP requests)

## Notes

- Make sure the backend API is running before starting the frontend
- The application uses CORS for cross-origin requests
