# Image Gallery App

A modern, responsive image gallery application built with React that fetches and displays beautiful images from the Picsum Photos API. The app features pagination, allowing users to explore a vast collection of high-quality images.

## Features

- **Responsive Grid Layout**: Displays images in a flexible grid that adapts to different screen sizes (1-5 columns based on viewport).
- **Pagination**: Navigate through pages of images with Previous and Next buttons.
- **Image Details**: Each image card shows the author's name and unique ID.
- **Smooth Animations**: Hover effects and transitions for an enhanced user experience.
- **Dark Theme**: Sleek dark gradient background with glassmorphism-style cards.

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **API**: Picsum Photos API (https://picsum.photos/)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/image-gallery-app.git
   cd image-gallery-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal).

## Usage

- The app loads 20 images per page from the Picsum API.
- Use the "Prev" and "Next" buttons to navigate between pages.
- Click on image cards to view them in more detail (if implemented in future updates).
- The current page number is displayed in the navigation bar.

## API Information

This app uses the [Picsum Photos API](https://picsum.photos/) to fetch random images. The API provides:

- High-quality, placeholder images
- Author information for each image
- Unique IDs for tracking

## Project Structure

```
src/
├── App.jsx          # Main application component
├── main.jsx         # Entry point
├── index.css        # Global styles
├── components/
│   ├── Nav.jsx      # Pagination navigation
│   └── Card.jsx     # Individual image card
└── assets/
    └── react.svg    # React logo
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Images provided by [Picsum Photos](https://picsum.photos/)
- Built with [React](https://reactjs.org/) and [Vite](https://vitejs.dev/)
