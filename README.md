# Pokemon Angular App

A modern Angular web application that displays Pokémon data fetched from the [PokeAPI](https://pokeapi.co/api/v2/). Each Pokémon is displayed on a summary page with individual detail pages showing comprehensive stats and information.

## Features

- **Pokémon List**: Browse through Pokémon with pagination
- **Pokémon Details**: View comprehensive information about each Pokémon including:
  - Height and weight
  - Pokémon types with color-coded badges
  - Base stats visualization
  - Official artwork sprite
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Fast API Integration**: Uses Angular's HttpClient to fetch data from PokeAPI

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── pokemon-list/        # List of Pokémon with pagination
│   │   └── pokemon-detail/      # Detailed view of a single Pokémon
│   ├── services/
│   │   └── pokemon.service.ts   # Service for PokeAPI calls
│   ├── app.component.*          # Root component
│   └── app.routes.ts            # Routing configuration
├── index.html
├── main.ts
└── styles.css
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Navigate to `http://localhost:4200/` in your browser.

## Development

- **Build**: `npm run build`
- **Watch Mode**: `npm run watch`
- **Test**: `npm test`

## API Integration

The application uses the PokeAPI v2 endpoints:
- `/pokemon?limit={limit}&offset={offset}` - Get list of Pokémon
- `/pokemon/{name}` - Get details for a specific Pokémon

## Technologies

- **Angular 17**: Modern web framework
- **TypeScript**: For type-safe code
- **RxJS**: Reactive programming with Observables
- **CSS**: Responsive styling with gradients and animations

## Future Enhancements

- Advanced filtering and search
- Pokémon evolution chains
- Move information
- Type effectiveness charts
- Favorites/bookmarking feature

## License

This project is open source and available under the MIT License.
