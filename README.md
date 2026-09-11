# WTWR — What to Wear

WTWR (What to Wear) is a full-stack weather-based clothing application that helps users decide what to wear based on current weather conditions.

The application uses real-time weather data to recommend clothing for hot, warm, or cold weather. Users can create an account, manage their profile, add clothing items, and interact with garments through likes and item management.

## Features

### Weather-Based Recommendations

- Displays current weather information using the OpenWeather API
- Recommends clothing based on hot, warm, or cold conditions
- Allows users to switch between Fahrenheit and Celsius
- Displays different weather card images based on current conditions

### User Authentication

Users can:

- Create an account
- Log in and log out
- Stay logged in using JWT authentication
- Access a protected profile page

Authentication tokens are stored in `localStorage` and used to authorize protected API requests.

### User Profile

Each authenticated user has a personal profile where they can:

- View their name and avatar
- Update their profile information
- View clothing items they created
- Add new clothing items
- Delete clothing items they own
- Log out of their account

Items on the profile page are filtered by owner ID so that users only see clothing items belonging to their account.

### Clothing Items

Users can add garments by providing:

- Garment name
- Image URL
- Weather category: `hot`, `warm`, or `cold`

Clothing cards can also be opened in a preview modal for additional information.

Only the owner of an item is given the option to delete it.

### Likes

Authenticated users can like and unlike clothing items.

The heart icon updates based on whether the current user has already liked an item. Like information is stored through the backend API.

Like buttons are hidden from users who are not logged in.

## Technologies

### Frontend

- React
- JavaScript (ES6+)
- React Router
- React Context API
- React Hooks
- Vite
- CSS
- BEM methodology

### Backend & APIs

- Node.js
- Express
- MongoDB
- Mongoose
- REST API
- JWT authentication
- OpenWeather API

## React Architecture

The application uses reusable React components and shared state to keep the code organized and scalable.

Two React contexts are used:

- `CurrentUserContext` — provides information about the authenticated user
- `CurrentTemperatureUnitContext` — manages the Fahrenheit/Celsius temperature setting

A custom `useForm` hook is also used to manage form input values.

## API Functionality

The frontend communicates with the Express backend to perform the following operations:

- Retrieve clothing items
- Add clothing items
- Delete clothing items
- Like clothing items
- Unlike clothing items
- Register users
- Authenticate users
- Retrieve the current user
- Update profile information

Protected requests use JWT authorization:

`Authorization: Bearer <token>`

## Figma

- Link to the project on [Figma](https://www.figma.com/design/bfVOvqlLmoKZ5lpro8WWBe/Sprint-14_-WTWR?node-id=1-1543&t=BRY3QxWGylieik7f-0)

## Backend Repository

The frontend connects to a separate Express backend that handles authentication,
users, clothing items, likes, and authorization.

**Backend repository:** [GitHub](https://github.com/Marrr14N/se_project_express)

- Link to the project on [GitHub](https://github.com/Marrr14N/se_project_react)

## Project Pitch Video

This video showcases the project’s functionality while also outlining the development process and key challenges encountered during implementation.
[this video](https://drive.google.com/file/d/19npvJcrRQWaZW4zh2n4cpqfhJa-ZgDsd/view?usp=sharing)
