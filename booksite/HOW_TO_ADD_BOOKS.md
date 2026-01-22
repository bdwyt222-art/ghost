# How to Add Books to BookPro

## Method 1: Direct JavaScript Editing

Open `script.js` and find the `books` array. Add new book objects following this format:

```javascript
{
    id: 7,                    // Unique number (increment from last book)
    title: "Book Title",      // Book name
    author: "Author Name",    // Author name
    genre: "Fiction",         // Options: Fiction, Non-Fiction, Mystery, Sci-Fi, Fantasy, Biography
    status: "wishlist",       // Options: reading, completed, wishlist
    coverColor: "#6366f1",    // Hex color for book cover
    content: [
        "Chapter 1: Title\nChapter content goes here...",
        "Chapter 2: Title\nMore content here..."
    ]
}
```

## Method 2: Copy-Paste Template

Copy this template and modify the values:

```javascript
{
    id: [NEXT_NUMBER],
    title: "[BOOK_TITLE]",
    author: "[AUTHOR_NAME]",
    genre: "[GENRE]",         // Fiction/Non-Fiction/Mystery/Sci-Fi/Fantasy/Biography
    status: "[STATUS]",       // reading/completed/wishlist
    coverColor: "#[HEX_COLOR]",
    content: [
        "Chapter 1: [CHAPTER_TITLE]\n[CHAPTER_CONTENT]",
        "Chapter 2: [CHAPTER_TITLE]\n[CHAPTER_CONTENT]"
    ]
}
```

## Example Books to Add

### Example 1: Fiction Book
```javascript
{
    id: 7,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    status: "wishlist",
    coverColor: "#f59e0b",
    content: [
        "Chapter 1: The Green Light\nIn my younger and more vulnerable years my father gave me some advice that I've carried with me ever since.",
        "Chapter 2: The Parties\nThere was music from my neighbor's house through the summer nights. In his blue gardens men and girls came and went like moths among the whisperings and the champagne and the stars."
    ]
}
```

### Example 2: Science Fiction
```javascript
{
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    status: "reading",
    coverColor: "#10b981",
    content: [
        "Chapter 1: Desert Planet\nThe spice must flow. The desert planet Arrakis, source of the most valuable substance in the universe.",
        "Chapter 2: The Prophecy\nHe shall know your ways as if he had lived a thousand lives. He shall know your weaknesses and strike with precision."
    ]
}
```

### Example 3: Biography
```javascript
{
    id: 9,
    title: "Steve Jobs",
    author: "Walter Isaacson",
    genre: "Biography",
    status: "completed",
    coverColor: "#8b5cf6",
    content: [
        "Chapter 1: Early Years\nSteve Jobs was adopted at birth and grew up in Silicon Valley during its formative years.",
        "Chapter 2: Apple Begins\nIn a garage in Los Altos, California, Steve Jobs and Steve Wozniak founded Apple Computer."
    ]
}
```

## Tips for Adding Books

1. **Unique IDs**: Each book must have a unique ID number
2. **Valid Genres**: Use only the supported genres (Fiction, Non-Fiction, Mystery, Sci-Fi, Fantasy, Biography)
3. **Status Values**: Use only "reading", "completed", or "wishlist"
4. **Cover Colors**: Use hex colors like "#ff0000" for red, "#00ff00" for green, etc.
5. **Content Format**: Use "\n" to create line breaks in chapters

## After Adding Books

1. Save the `script.js` file
2. Refresh the website in your browser
3. The new books will appear in your library
4. Account statistics will automatically update

## Need Help?

If you need assistance adding books or customizing the website further, just ask!