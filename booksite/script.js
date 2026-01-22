// Sample book data
const books = [
    // PDF Book Example - Add your PDF books like this:
    // {
    //     id: 100,
    //     title: "Your PDF Book Title",
    //     author: "Author Name",
    //     genre: "Fiction",
    //     status: "wishlist",
    //     coverColor: "#6366f1",
    //     isPdf: true,
    //     pdfUrl: "books/your-book.pdf",
    //     content: ["This is a PDF book. Click 'Read' to view the PDF file."]
    // },
    {
        id: 1,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        genre: "Mystery",
        status: "completed",
        coverColor: "#f87171",
        content: [
            "Chapter 1: The Confession\nAlice had always been the quiet one in the family, the one who observed rather than participated. But when she shot her husband five times in the face and then never spoke another word, she set in motion a chain of events that would captivate the nation.",
            "Chapter 2: The Therapist\nTheo Faber was determined to get Alice to talk. As a psychotherapist at The Grove, a secure psychiatric facility, he had seen many patients who refused to speak. But Alice was different. Her silence wasn't born of trauma or mental illness—it was deliberate.",
            "Chapter 3: The Past\nAs Theo delved deeper into Alice's history, he began to uncover the dark secrets that led to her husband's murder. But with each revelation came a new mystery, and Theo realized that Alice's silence might be protecting someone—perhaps even him."
        ]
    },
    {
        id: 2,
        title: "Project Hail Mary",
        author: "Andy Weir",
        genre: "Sci-Fi",
        status: "reading",
        coverColor: "#60a5fa",
        content: [
            "Chapter 1: Am I My Own Mother?\nRyland Grace wakes up on a spaceship with no memory of who he is or how he got there. As he struggles to piece together his identity, he discovers that he's humanity's last hope for survival.",
            "Chapter 2: The Problem\nEarth is dying. The sun is being consumed by an alien microorganism that's blocking sunlight and cooling the planet. Ryland's mission: to save humanity from extinction.",
            "Chapter 3: The Solution\nWorking with an unlikely alien ally, Ryland must use his scientific knowledge to find a way to save both Earth and the alien's home planet from the same cosmic threat."
        ]
    },
    {
        id: 3,
        title: "The Midnight Library",
        author: "Matt Haig",
        genre: "Fiction",
        status: "wishlist",
        coverColor: "#a78bfa",
        content: [
            "Chapter 1: Between Life and Death\nBetween life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
            "Chapter 2: The Choices\nNora Seed finds herself faced with this decision. Cast out from her job, her family, and her ex-boyfriend, she is on the edge of suicide. But the Midnight Library offers her the chance to experience the lives she might have lived.",
            "Chapter 3: The Discovery\nAs Nora explores different versions of herself, she begins to understand that regret is a burden and that every life has meaning, even the one she thought was the worst."
        ]
    },
    {
        id: 4,
        title: "Educated",
        author: "Tara Westover",
        genre: "Biography",
        status: "completed",
        coverColor: "#34d399",
        content: [
            "Chapter 1: The Treasure\nI am speaking to you from the basement of my childhood home. The room is dark except for the light coming in from the doorway. I am sitting on the floor, surrounded by buckets of paint thinner and lye, and I am seventeen years old.",
            "Chapter 2: The Mountain\nWe were never prepared for the outside world. My father believed the government was evil, that universities were a tool of the Devil, and that doctors were out to kill us. I had never set foot in a classroom until I was seventeen.",
            "Chapter 3: The Education\nMy journey to Cambridge University and beyond taught me that education is not just about learning facts, but about questioning the world around you and finding your own voice."
        ]
    },
    {
        id: 5,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: "Fantasy",
        status: "reading",
        coverColor: "#fbbf24",
        content: [
            "Chapter 1: An Unexpected Party\nIn a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell, nor yet a dry, bare, sandy hole with nothing in it to sit down on or to eat: it was a hobbit-hole, and that means comfort.",
            "Chapter 2: Roast Mutton\nThe adventures of Bilbo Baggins begin when Gandalf the wizard and thirteen dwarves arrive at his door, seeking his help in reclaiming the Lonely Mountain from the dragon Smaug.",
            "Chapter 3: A Short Rest\nBilbo's journey leads him and the company into danger, where they must rely on wit and courage to survive the perils of Middle-earth."
        ]
    },
    {
        id: 6,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        genre: "Non-Fiction",
        status: "wishlist",
        coverColor: "#f472b6",
        content: [
            "Chapter 1: An Animal of No Significance\nAbout 100,000 years ago, at least six different species of humans inhabited Earth. Today there is just one. How did our species succeed in the battle for dominance?",
            "Chapter 2: The Tree of Knowledge\nThe Cognitive Revolution gave Sapiens an unprecedented ability to transmit information and cooperate in large numbers, leading to the development of complex societies.",
            "Chapter 3: A Permanent Agricultural Revolution\nThe Agricultural Revolution seemed to improve human life, but it actually made people worse off in many ways. So why did it happen?"
        ]
    },
    // Example of how to add more books:
    // {
    //     id: 7,
    //     title: "Your Book Title Here",
    //     author: "Author Name",
    //     genre: "Fiction", // Fiction, Non-Fiction, Mystery, Sci-Fi, Fantasy, Biography
    //     status: "wishlist", // reading, completed, wishlist
    //     coverColor: "#6366f1", // Any hex color
    //     content: [
    //         "Chapter 1: Title\nYour chapter content here...",
    //         "Chapter 2: Title\nMore content here..."
    //     ]
    // }
];

// Current reading state
let currentBook = null;
let currentPage = 0;
let fontSize = 1.1; // rem
let isDarkTheme = false;

// Reading statistics
let readingStats = {
    booksRead: 0,
    totalPagesRead: 0,
    readingTime: 0, // in minutes
    favoriteGenres: {},
    streakDays: 0,
    lastReadingDate: null
};

// Music Player State
let isPlaying = false;
let currentVolume = 70;
let currentTime = 0;
let totalTime = 180; // 3 minutes in seconds

// Spotify Integration
let spotifyPlayer = null;
let spotifyAccessToken = null;
let currentTrack = null;

// DOM Elements
const featuredBooksGrid = document.getElementById('featuredBooksGrid');
const libraryBooksGrid = document.getElementById('libraryBooksGrid');

// Add Book Modal Elements
const addBookBtn = document.getElementById('addBookBtn');
const addBookModal = document.getElementById('addBookModal');
const closeAddBook = document.querySelector('.close-add-book');
const cancelAddBook = document.getElementById('cancelAddBook');
const addBookForm = document.getElementById('addBookForm');
const isPdfBook = document.getElementById('isPdfBook');
const pdfUrlGroup = document.getElementById('pdfUrlGroup');
const pdfUploadGroup = document.getElementById('pdfUploadGroup');
const uploadPdfBtn = document.getElementById('uploadPdfBtn');
const pdfFileInput = document.getElementById('pdfFile');
const fileName = document.getElementById('fileName');
const readerModal = document.getElementById('readerModal');
const accountModal = document.getElementById('accountModal');

// Internet Import Elements
const internetImportGroup = document.getElementById('internetImportGroup');
const bookUrl = document.getElementById('bookUrl');
const importFromInternetBtn = document.getElementById('importFromInternetBtn');
const bookPageContent = document.getElementById('bookPageContent');
const currentPageSpan = document.getElementById('currentPage');
const totalPagesSpan = document.getElementById('totalPages');
const progressSlider = document.getElementById('progressSlider');
const progressPercent = document.getElementById('progressPercent');
const readerBookTitle = document.getElementById('readerBookTitle');
const readerBookAuthor = document.getElementById('readerBookAuthor');
const closeReader = document.getElementById('closeReader');
const prevPage = document.getElementById('prevPage');
const nextPage = document.getElementById('nextPage');
const genreFilter = document.getElementById('genreFilter');
const statusFilter = document.getElementById('statusFilter');
const searchInput = document.getElementById('searchInput');
const browseBtn = document.getElementById('browseBtn');
const featuredBtn = document.getElementById('featuredBtn');
const fontSizeDecrease = document.getElementById('fontSizeDecrease');
const fontSizeIncrease = document.getElementById('fontSizeIncrease');
const themeToggle = document.getElementById('themeToggle');
const totalBooks = document.getElementById('totalBooks');
const readingHours = document.getElementById('readingHours');
const achievements = document.getElementById('achievements');
const closeAccount = document.querySelector('.close-account');

// Music Player Elements
const musicPlayerIcon = document.getElementById('musicPlayerIcon');
const musicPlayerPanel = document.getElementById('musicPlayerPanel');
const closePlayer = document.getElementById('closePlayer');
const playPause = document.getElementById('playPause');
const prevTrack = document.getElementById('prevTrack');
const nextTrack = document.getElementById('nextTrack');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');

// Spotify Elements
const connectSpotify = document.getElementById('connectSpotify');
const spotifyLogin = document.getElementById('spotifyLogin');
const nowPlaying = document.getElementById('nowPlaying');
const playerControls = document.getElementById('playerControls');
const spotifyPlaylists = document.getElementById('spotifyPlaylists');
const volumeControl = document.getElementById('volumeControl');
const progressContainer = document.getElementById('progressContainer');
const albumImage = document.getElementById('albumImage');
const defaultAlbumIcon = document.getElementById('defaultAlbumIcon');
const currentTrackEl = document.getElementById('currentTrack');
const trackArtistEl = document.getElementById('trackArtist');

// Save Track Element
const saveTrackBtn = document.getElementById('saveTrack');

// Playlist Management Elements
const addPlaylistBtn = document.getElementById('addPlaylistBtn');
const playlistList = document.getElementById('playlistList');
const customPlaylistList = document.getElementById('customPlaylistList');
const customPlaylists = document.getElementById('customPlaylists');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedBooks();
    loadLibraryBooks();
    setupEventListeners();
    updateAccountStats();
    animateOnLoad();
    updateTimeDisplay(); // Initialize music player time display
});

// Load featured books
function loadFeaturedBooks() {
    featuredBooksGrid.innerHTML = '';
    
    const featured = books.slice(0, 6); // Show first 6 books as featured
    
    featured.forEach((book, index) => {
        const bookCard = createBookCard(book);
        bookCard.style.animationDelay = `${index * 0.1}s`;
        featuredBooksGrid.appendChild(bookCard);
    });
    
    // Add animation classes
    setTimeout(() => {
        document.querySelectorAll('#featuredBooksGrid .book-card').forEach(card => {
            card.classList.add('fade-in');
        });
    }, 100);
}

// Load library books
function loadLibraryBooks() {
    libraryBooksGrid.innerHTML = '';
    
    const filteredBooks = filterBooks();
    
    filteredBooks.forEach((book, index) => {
        const bookCard = createBookCard(book);
        bookCard.style.animationDelay = `${index * 0.1}s`;
        libraryBooksGrid.appendChild(bookCard);
    });
    
    // Add animation classes
    setTimeout(() => {
        document.querySelectorAll('#libraryBooksGrid .book-card').forEach(card => {
            card.classList.add('fade-in');
        });
    }, 100);
}

// Create book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="book-cover-large" style="background: ${book.coverColor};">
            <i class="fas fa-book"></i>
        </div>
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <span class="book-genre">${book.genre}</span>
            <div class="book-actions">
                <button class="book-btn read-btn" data-id="${book.id}">Read</button>
                <button class="book-btn favorite-btn" data-id="${book.id}">❤️</button>
                <button class="book-btn delete-btn" data-id="${book.id}" title="Delete Book">🗑️</button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter books based on selections
function filterBooks() {
    let filtered = [...books];
    
    // Apply genre filter
    const genreValue = genreFilter.value;
    if (genreValue !== 'all') {
        filtered = filtered.filter(book => book.genre.toLowerCase() === genreValue);
    }
    
    // Apply status filter
    const statusValue = statusFilter.value;
    if (statusValue !== 'all') {
        filtered = filtered.filter(book => book.status === statusValue);
    }
    
    // Apply search filter
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filtered = filtered.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.genre.toLowerCase().includes(searchTerm)
        );
    }
    
    return filtered;
}

// Setup event listeners
function setupEventListeners() {
    // Add Book Events
    addBookBtn.addEventListener('click', openAddBookModal);
    closeAddBook.addEventListener('click', closeAddBookModal);
    cancelAddBook.addEventListener('click', closeAddBookModal);
    addBookForm.addEventListener('submit', handleAddBook);
    isPdfBook.addEventListener('change', togglePdfFields);
    uploadPdfBtn.addEventListener('click', triggerFileUpload);
    pdfFileInput.addEventListener('change', handleFileSelect);
    
    // Close add book modal when clicking outside
    addBookModal.addEventListener('click', function(e) {
        if (e.target === addBookModal) {
            closeAddBookModal();
        }
    });
    // Music Player Events
    musicPlayerIcon.addEventListener('click', toggleMusicPlayer);
    closePlayer.addEventListener('click', closeMusicPlayer);
    playPause.addEventListener('click', togglePlayPause);
    prevTrack.addEventListener('click', playPreviousTrack);
    nextTrack.addEventListener('click', playNextTrack);
    volumeSlider.addEventListener('input', handleVolumeChange);
    progressBar.addEventListener('input', handleProgressChange);
    
    // Spotify Events
    connectSpotify.addEventListener('click', connectToSpotify);
    addPlaylistBtn.addEventListener('click', showAddPlaylistForm);
    saveTrackBtn.addEventListener('click', saveCurrentTrack);
    
    // Playlist item click events (delegated)
    playlistList.addEventListener('click', handlePlaylistClick);
    customPlaylistList.addEventListener('click', handlePlaylistClick);
    
    // Close player when clicking outside
    document.addEventListener('click', function(e) {
        if (musicPlayerPanel.classList.contains('active') && 
            !musicPlayerPanel.contains(e.target) && 
            !musicPlayerIcon.contains(e.target)) {
            closeMusicPlayer();
        }
    });
    // Filter events
    genreFilter.addEventListener('change', loadLibraryBooks);
    statusFilter.addEventListener('change', loadLibraryBooks);
    searchInput.addEventListener('input', loadLibraryBooks);
    
    // Button events
    browseBtn.addEventListener('click', scrollToLibrary);
    featuredBtn.addEventListener('click', scrollToFeatured);
    
    // Reader modal events
    closeReader.addEventListener('click', closeBookReader);
    prevPage.addEventListener('click', goToPrevPage);
    nextPage.addEventListener('click', goToNextPage);
    
    // Font size controls
    fontSizeDecrease.addEventListener('click', () => adjustFontSize(-0.1));
    fontSizeIncrease.addEventListener('click', () => adjustFontSize(0.1));
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Progress slider
    progressSlider.addEventListener('input', handleProgressChange);
    
    // Account modal
    document.querySelector('.user-profile').addEventListener('click', toggleAccountModal);
    closeAccount.addEventListener('click', toggleAccountModal);
    
    // Close modals when clicking outside
    readerModal.addEventListener('click', function(e) {
        if (e.target === readerModal) {
            closeBookReader();
        }
    });
    
    accountModal.addEventListener('click', function(e) {
        if (e.target === accountModal) {
            toggleAccountModal();
        }
    });
    
    // Read button events (delegated)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('read-btn')) {
            const bookId = parseInt(e.target.dataset.id);
            openBookReader(bookId);
        }
    });
    
    // Favorite button events (delegated)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('favorite-btn')) {
            const bookId = parseInt(e.target.dataset.id);
            toggleFavorite(bookId);
        }
    });
    
    // Delete button events (delegated)
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const bookId = parseInt(e.target.dataset.id);
            deleteBook(bookId);
        }
    });
    
    // Internet import events
    importFromInternetBtn.addEventListener('click', importBookFromInternet);
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-menu a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Open book reader
function openBookReader(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    currentBook = book;
    currentPage = 0;
    
    // Check if it's a PDF book
    if (book.isPdf) {
        openPdfReader(book);
        return;
    }
    
    // Set book info
    readerBookTitle.textContent = book.title;
    readerBookAuthor.textContent = `by ${book.author}`;
    
    // Set total pages
    totalPagesSpan.textContent = book.content.length;
    
    // Update page content
    updatePageContent();
    
    // Update progress
    updateProgress();
    
    // Show modal
    readerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Open PDF reader
function openPdfReader(book) {
    // Create PDF viewer modal
    const pdfModal = document.createElement('div');
    pdfModal.className = 'pdf-modal';
    pdfModal.innerHTML = `
        <div class="pdf-content">
            <div class="pdf-header">
                <div class="pdf-book-info">
                    <h3>${book.title}</h3>
                    <p>by ${book.author}</p>
                </div>
                <div class="pdf-controls">
                    <button class="pdf-btn" id="zoomInBtn" title="Zoom In">
                        <i class="fas fa-search-plus"></i>
                    </button>
                    <button class="pdf-btn" id="zoomOutBtn" title="Zoom Out">
                        <i class="fas fa-search-minus"></i>
                    </button>
                    <button class="pdf-btn" id="downloadBtn" title="Download PDF">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="close-pdf">×</button>
                </div>
            </div>
            <div class="pdf-viewer">
                <iframe id="pdfViewer" src="${book.pdfUrl}" width="100%" height="100%" frameborder="0"></iframe>
            </div>
            <div class="pdf-footer">
                <p>PDF Viewer - Use browser controls to navigate</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(pdfModal);
    document.body.style.overflow = 'hidden';
    
    // Get elements
    const pdfViewer = document.getElementById('pdfViewer');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    
    let scale = 1.0;
    
    // Zoom functionality
    zoomInBtn.addEventListener('click', () => {
        scale += 0.1;
        pdfViewer.style.transform = `scale(${scale})`;
        pdfViewer.style.transformOrigin = 'top left';
    });
    
    zoomOutBtn.addEventListener('click', () => {
        if (scale > 0.5) {
            scale -= 0.1;
            pdfViewer.style.transform = `scale(${scale})`;
            pdfViewer.style.transformOrigin = 'top left';
        }
    });
    
    // Download functionality
    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.href = book.pdfUrl;
        link.download = `${book.title.replace(/[^a-z0-9]/gi, '_')}.pdf`;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification(`Downloading: ${book.title}.pdf`, 'info');
    });
    
    // Close PDF modal
    pdfModal.querySelector('.close-pdf').addEventListener('click', function() {
        document.body.removeChild(pdfModal);
        document.body.style.overflow = 'auto';
    });
    
    // Close on outside click
    pdfModal.addEventListener('click', function(e) {
        if (e.target === pdfModal) {
            document.body.removeChild(pdfModal);
            document.body.style.overflow = 'auto';
        }
    });
}

// Close book reader
function closeBookReader() {
    readerModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentBook = null;
    currentPage = 0;
}

// Update page content
function updatePageContent() {
    if (!currentBook) return;
    
    bookPageContent.innerHTML = `<p style="font-size: ${fontSize}rem;">${currentBook.content[currentPage].replace(/\n/g, '</p><p style="font-size: ${fontSize}rem;">')}</p>`;
    currentPageSpan.textContent = currentPage + 1;
    
    // Update slider
    const progress = ((currentPage + 1) / currentBook.content.length) * 100;
    progressSlider.value = progress;
    progressPercent.textContent = Math.round(progress) + '%';
    
    // Enable/disable buttons
    prevPage.disabled = currentPage === 0;
    nextPage.disabled = currentPage === currentBook.content.length - 1;
}

// Go to next page
function goToNextPage() {
    if (!currentBook || currentPage >= currentBook.content.length - 1) return;
    
    currentPage++;
    updatePageContent();
}

// Go to previous page
function goToPrevPage() {
    if (!currentBook || currentPage === 0) return;
    
    currentPage--;
    updatePageContent();
}

// Adjust font size
function adjustFontSize(change) {
    fontSize = Math.max(0.8, Math.min(2.0, fontSize + change)); // Limit between 0.8rem and 2.0rem
    updatePageContent();
}

// Toggle theme
function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    readerModal.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
    
    // Update button icon
    const icon = themeToggle.querySelector('i');
    icon.className = isDarkTheme ? 'fas fa-sun' : 'fas fa-moon';
}

// Update progress
function updateProgress() {
    if (!currentBook) return;
    
    const progress = ((currentPage + 1) / currentBook.content.length) * 100;
    progressSlider.value = progress;
    progressPercent.textContent = Math.round(progress) + '%';
}

// Handle progress change
function handleProgressChange() {
    if (!currentBook) return;
    
    const progress = parseFloat(progressSlider.value);
    const totalPages = currentBook.content.length;
    const targetPage = Math.floor((progress / 100) * totalPages);
    
    currentPage = Math.min(targetPage, totalPages - 1);
    updatePageContent();
}

// Toggle favorite
function toggleFavorite(bookId) {
    // In a real app, this would update user's favorites
    showNotification('Added to favorites!', 'success');
}

// Delete book
function deleteBook(bookId) {
    const bookIndex = books.findIndex(book => book.id === bookId);
    if (bookIndex === -1) {
        showNotification('Book not found!', 'warning');
        return;
    }
    
    const book = books[bookIndex];
    if (confirm(`Are you sure you want to delete "${book.title}" by ${book.author}?`)) {
        books.splice(bookIndex, 1);
        
        // Update displays
        loadFeaturedBooks();
        loadLibraryBooks();
        updateAccountStats();
        
        showNotification(`Successfully deleted "${book.title}" from your library!`, 'success');
    }
}

// Delete all books
function deleteAllBooks() {
    if (books.length === 0) {
        showNotification('Your library is already empty!', 'info');
        return;
    }
    
    if (confirm(`Are you sure you want to delete ALL ${books.length} books from your library? This action cannot be undone!`)) {
        books = []; // Clear the entire books array
        
        // Update displays
        loadFeaturedBooks();
        loadLibraryBooks();
        updateAccountStats();
        
        showNotification(`Successfully deleted all books from your library!`, 'success');
    }
}

// Load popular books from predefined list
function loadPopularBooks() {
    const popularBooksGrid = document.getElementById('popularBooksGrid');
    popularBooksGrid.innerHTML = '';
    
    // Predefined list of popular books
    const popularBooks = [
        { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", coverColor: "#3b82f6" },
        { title: "1984", author: "George Orwell", genre: "Dystopian Fiction", coverColor: "#ef4444" },
        { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", coverColor: "#10b981" },
        { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", coverColor: "#8b5cf6" },
        { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", coverColor: "#f59e0b" },
        { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Fiction", coverColor: "#ec4899" },
        { title: "Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#06b6d4" },
        { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#84cc16" },
        { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian Fiction", coverColor: "#f97316" },
        { title: "The Lord of the Flies", author: "William Golding", genre: "Allegorical Novel", coverColor: "#64748b" }
    ];
    
    popularBooks.forEach((book, index) => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-cover-large" style="background: ${book.coverColor};">
                <i class="fas fa-book"></i>
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-genre">${book.genre}</span>
                <div class="book-actions">
                    <button class="book-btn read-btn" onclick="addPopularBookToLibrary(${index})">Add to Library</button>
                </div>
            </div>
        `;
        popularBooksGrid.appendChild(bookCard);
    });
}

// Add a specific popular book to the user's library
function addPopularBookToLibrary(index) {
    const popularBooks = [
        { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", coverColor: "#3b82f6" },
        { title: "1984", author: "George Orwell", genre: "Dystopian Fiction", coverColor: "#ef4444" },
        { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", coverColor: "#10b981" },
        { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", coverColor: "#8b5cf6" },
        { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", coverColor: "#f59e0b" },
        { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Fiction", coverColor: "#ec4899" },
        { title: "Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#06b6d4" },
        { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#84cc16" },
        { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian Fiction", coverColor: "#f97316" },
        { title: "The Lord of the Flies", author: "William Golding", genre: "Allegorical Novel", coverColor: "#64748b" }
    ];
    
    const selectedBook = popularBooks[index];
    
    // Generate a unique ID
    const newId = Math.max(...books.map(book => book.id), 0) + 1;
    
    // Create a new book object
    const newBook = {
        id: newId,
        title: selectedBook.title,
        author: selectedBook.author,
        genre: selectedBook.genre,
        status: 'wishlist',
        coverColor: selectedBook.coverColor,
        content: [`Welcome to ${selectedBook.title} by ${selectedBook.author}. This is a classic book that has been added to your library.`]
    };
    
    // Add to books array
    books.push(newBook);
    
    // Update displays
    loadFeaturedBooks();
    loadLibraryBooks();
    updateAccountStats();
    
    showNotification(`Successfully added "${selectedBook.title}" to your library!`, 'success');
}

// Add all popular books to the user's library
function addAllPopularBooks() {
    if (confirm(`Are you sure you want to add all 10 popular books to your library? This will add them to your wishlist.`)) {
        const popularBooks = [
            { title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", coverColor: "#3b82f6" },
            { title: "1984", author: "George Orwell", genre: "Dystopian Fiction", coverColor: "#ef4444" },
            { title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", coverColor: "#10b981" },
            { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic Fiction", coverColor: "#8b5cf6" },
            { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", genre: "Fantasy", coverColor: "#f59e0b" },
            { title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Fiction", coverColor: "#ec4899" },
            { title: "Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#06b6d4" },
            { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", coverColor: "#84cc16" },
            { title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian Fiction", coverColor: "#f97316" },
            { title: "The Lord of the Flies", author: "William Golding", genre: "Allegorical Novel", coverColor: "#64748b" }
        ];
        
        let addedCount = 0;
        
        for (const book of popularBooks) {
            // Check if the book is already in the library
            const existingBook = books.find(b => b.title === book.title && b.author === book.author);
            
            if (!existingBook) {
                const newId = Math.max(...books.map(b => b.id), 0) + 1;
                
                const newBook = {
                    id: newId,
                    title: book.title,
                    author: book.author,
                    genre: book.genre,
                    status: 'wishlist',
                    coverColor: book.coverColor,
                    content: [`Welcome to ${book.title} by ${book.author}. This is a classic book that has been added to your library.`]
                };
                
                books.push(newBook);
                addedCount++;
            }
        }
        
        if (addedCount > 0) {
            // Update displays
            loadFeaturedBooks();
            loadLibraryBooks();
            updateAccountStats();
            
            showNotification(`Successfully added ${addedCount} popular books to your library!`, 'success');
        } else {
            showNotification('All popular books are already in your library!', 'info');
        }
    }
}

// Load popular books when page loads
window.addEventListener('load', function() {
    loadPopularBooks();
});

// Import book from internet
async function importBookFromInternet() {
    const url = bookUrl.value.trim();
    
    if (!url) {
        showNotification('Please enter a book URL', 'warning');
        return;
    }
    
    // Validate URL format
    try {
        new URL(url);
    } catch (e) {
        showNotification('Please enter a valid URL', 'warning');
        return;
    }
    
    showNotification('Importing book from internet...', 'info');
    
    try {
        // Show loading indicator
        importFromInternetBtn.disabled = true;
        importFromInternetBtn.textContent = 'Importing...';
        
        // Determine if it's a PDF or text-based book
        if (url.toLowerCase().endsWith('.pdf')) {
            // For PDF files, create a PDF book
            await importPdfFromUrl(url);
        } else {
            // For other formats, attempt to fetch and parse content
            await importTextFromUrl(url);
        }
        
    } catch (error) {
        console.error('Error importing book:', error);
        showNotification('Failed to import book. Please check the URL and try again.', 'error');
    } finally {
        // Reset button
        importFromInternetBtn.disabled = false;
        importFromInternetBtn.textContent = 'Import from Internet';
    }
}

// Import PDF from URL
async function importPdfFromUrl(url) {
    // Create a temporary book object
    const filename = url.split('/').pop().split('#')[0].split('?')[0] || 'imported-book.pdf';
    const title = filename.replace(/\.pdf$/i, '') || 'Imported Book';
    
    // For PDF import, we'll create a PDF book with the URL
    const newId = Math.max(...books.map(book => book.id)) + 1;
    
    const newBook = {
        id: newId,
        title: title,
        author: 'Unknown Author',
        genre: 'E-Book',
        status: 'wishlist',
        coverColor: '#6366f1',
        content: ['This is a PDF book. Click Read to view the PDF file.'],
        isPdf: true,
        pdfUrl: url
    };
    
    // Add to books array
    books.push(newBook);
    
    // Update displays
    loadFeaturedBooks();
    loadLibraryBooks();
    updateAccountStats();
    
    showNotification(`Successfully imported PDF book: ${title}`, 'success');
}

// Import text-based book from URL
async function importTextFromUrl(url) {
    try {
        // Fetch the content from the URL
        const response = await fetch(url, {
            mode: 'cors',
            headers: {
                'Accept': 'text/html, text/plain, application/json',
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let content = await response.text();
        
        // Try to extract text content from HTML if it's HTML
        if (content.includes('<html>') || content.includes('<body>')) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(content, 'text/html');
            
            // Try to find main content areas
            let mainContent = doc.querySelector('main') || 
                           doc.querySelector('article') || 
                           doc.querySelector('[role="main"]') || 
                           doc.querySelector('body');
            
            if (mainContent) {
                content = mainContent.textContent || mainContent.innerText;
            }
        }
        
        // Create a basic title from URL or content
        const title = url.split('/').pop().split('.')[0] || 'Imported Book';
        
        // Split content into chapters (rough heuristic)
        let chapters = [];
        
        // If content is too long, split into chunks
        if (content.length > 10000) {
            // Split by paragraphs or sentences
            const paragraphs = content.match(/[^\r]+/g) || [];
            let currentChapter = '';
            
            for (const para of paragraphs) {
                if (currentChapter.length + para.length > 3000 && currentChapter) {
                    chapters.push(currentChapter.trim());
                    currentChapter = para;
                } else {
                    currentChapter += '\n\n' + para;
                }
            }
            
            if (currentChapter.trim()) {
                chapters.push(currentChapter.trim());
            }
        } else {
            chapters = [content];
        }
        
        // Create the book object
        const newId = Math.max(...books.map(book => book.id)) + 1;
        
        const newBook = {
            id: newId,
            title: title,
            author: 'Unknown Author',
            genre: 'E-Book',
            status: 'wishlist',
            coverColor: '#6366f1',
            content: chapters
        };
        
        // Add to books array
        books.push(newBook);
        
        // Update displays
        loadFeaturedBooks();
        loadLibraryBooks();
        updateAccountStats();
        
        showNotification(`Successfully imported book: ${title} (${chapters.length} chapters)`, 'success');
        
    } catch (error) {
        console.error('Error importing text from URL:', error);
        // Try to create a PDF book as fallback if it might be a PDF
        if (url.toLowerCase().includes('.pdf')) {
            await importPdfFromUrl(url);
        } else {
            throw error;
        }
    }
}

// Scroll to library
function scrollToLibrary() {
    document.getElementById('library').scrollIntoView({
        behavior: 'smooth'
    });
}

// Scroll to featured books
function scrollToFeatured() {
    document.getElementById('featured').scrollIntoView({
        behavior: 'smooth'
    });
}

// Update detailed stats in account modal
function updateDetailedStats(completed, reading, wishlist, favoriteGenre) {
    const accountContent = document.querySelector('.account-content');
    
    // Remove existing detailed stats if they exist
    const existingDetails = document.querySelector('.detailed-stats');
    if (existingDetails) {
        existingDetails.remove();
    }
    
    // Add detailed statistics
    const detailedStats = document.createElement('div');
    detailedStats.className = 'detailed-stats';
    detailedStats.innerHTML = `
        <div class="stats-section">
            <h4>Reading Activity</h4>
            <div class="activity-stats">
                <div class="activity-item">
                    <span class="activity-label">Currently Reading:</span>
                    <span class="activity-value">${reading} books</span>
                </div>
                <div class="activity-item">
                    <span class="activity-label">Wishlist:</span>
                    <span class="activity-value">${wishlist} books</span>
                </div>
                <div class="activity-item">
                    <span class="activity-label">Favorite Genre:</span>
                    <span class="activity-value">${favoriteGenre}</span>
                </div>
            </div>
        </div>
        <div class="stats-section">
            <h4>Reading Goals</h4>
            <div class="goal-progress">
                <div class="goal-item">
                    <div class="goal-info">\                        <span>Monthly Goal</span>
                        <span>2 books</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(completed % 2) * 50}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Insert after the stats cards
    const statsContainer = document.querySelector('.account-stats');
    statsContainer.parentNode.insertBefore(detailedStats, statsContainer.nextSibling);
}

// Toggle account modal
function toggleAccountModal() {
    accountModal.classList.toggle('active');
    document.body.style.overflow = accountModal.classList.contains('active') ? 'hidden' : 'auto';
    
    // Update stats when modal opens
    if (accountModal.classList.contains('active')) {
        updateAccountStats();
    }
}

// Update account stats
function updateAccountStats() {
    // Calculate real statistics
    const completedBooks = books.filter(book => book.status === 'completed').length;
    const readingBooks = books.filter(book => book.status === 'reading').length;
    const wishlistBooks = books.filter(book => book.status === 'wishlist').length;
    
    // Estimate reading time (assuming 200 words per minute, 80,000 words per book)
    const estimatedMinutesPerBook = 400; // 80,000 words ÷ 200 wpm
    const totalTimeMinutes = completedBooks * estimatedMinutesPerBook + readingBooks * (estimatedMinutesPerBook * 0.3);
    const totalTimeHours = Math.floor(totalTimeMinutes / 60);
    
    // Count genres
    const genreCounts = {};
    books.forEach(book => {
        genreCounts[book.genre] = (genreCounts[book.genre] || 0) + 1;
    });
    
    // Find favorite genre
    let favoriteGenre = 'Various';
    let maxCount = 0;
    for (const [genre, count] of Object.entries(genreCounts)) {
        if (count > maxCount) {
            maxCount = count;
            favoriteGenre = genre;
        }
    }
    
    // Update display
    totalBooks.textContent = completedBooks;
    readingHours.textContent = totalTimeHours;
    achievements.textContent = Math.floor(completedBooks / 3) + Math.floor(readingBooks / 2); // More achievements
    
    // Add detailed stats to account modal
    updateDetailedStats(completedBooks, readingBooks, wishlistBooks, favoriteGenre);
}

// Music Player Functions
function toggleMusicPlayer() {
    musicPlayerPanel.classList.toggle('active');
    musicPlayerIcon.classList.toggle('active');
}

function closeMusicPlayer() {
    musicPlayerPanel.classList.remove('active');
    musicPlayerIcon.classList.remove('active');
}

function togglePlayPause() {
    isPlaying = !isPlaying;
    const icon = playPause.querySelector('i');
    
    if (isPlaying) {
        icon.className = 'fas fa-pause';
        musicPlayerIcon.classList.add('active');
        startPlayback();
        showNotification('Now playing: Relaxing Reading Music', 'success');
    } else {
        icon.className = 'fas fa-play';
        musicPlayerIcon.classList.remove('active');
        pausePlayback();
        showNotification('Music paused', 'info');
    }
}

function playPreviousTrack() {
    showNotification('Playing previous track', 'info');
    // In a real app, this would change tracks
}

function playNextTrack() {
    showNotification('Playing next track', 'info');
    // In a real app, this would change tracks
}

function handleVolumeChange() {
    currentVolume = parseInt(volumeSlider.value);
    // In a real app, this would control actual audio volume
}

function handleProgressChange() {
    currentTime = Math.floor((parseInt(progressBar.value) / 100) * totalTime);
    updateTimeDisplay();
}

function startPlayback() {
    // Simulate playback progress
    const interval = setInterval(() => {
        if (!isPlaying || currentTime >= totalTime) {
            clearInterval(interval);
            if (currentTime >= totalTime) {
                // Auto-play next track or loop
                currentTime = 0;
                progressBar.value = 0;
                updateTimeDisplay();
            }
            return;
        }
        
        currentTime++;
        const progressPercent = (currentTime / totalTime) * 100;
        progressBar.value = progressPercent;
        updateTimeDisplay();
    }, 1000);
}

function pausePlayback() {
    // Pause logic would go here
}

function updateTimeDisplay() {
    currentTimeEl.textContent = formatTime(currentTime);
    totalTimeEl.textContent = formatTime(totalTime);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Spotify Integration Functions
function connectToSpotify() {
    // Check if we have a stored token
    const storedToken = localStorage.getItem('spotify_access_token');
    if (storedToken) {
        spotifyAccessToken = storedToken;
        initializeSpotifyWithToken();
        return;
    }
    
    // Define your Spotify app credentials
    const clientId = 'YOUR_SPOTIFY_CLIENT_ID'; // Replace with your client ID
    const redirectUri = encodeURIComponent(window.location.href);
    
    // Construct the authorization URL
    const scopes = 'streaming user-read-private user-read-email user-library-read user-library-modify user-read-playback-state user-modify-playback-state user-read-currently-playing';
    const authUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=${encodeURIComponent(scopes)}&response_type=token&show_dialog=true`;
    
    // Open Spotify authorization in a popup
    const width = 600;
    const height = 600;
    const left = (screen.width / 2) - (width / 2);
    const top = (screen.height / 2) - (height / 2);
    
    const authWindow = window.open(
        authUrl,
        'Spotify Auth',
        `width=${width},height=${height},top=${top},left=${left},popup=1`
    );
    
    // Poll for token in localStorage
    const tokenCheckInterval = setInterval(() => {
        const token = localStorage.getItem('spotify_access_token');
        if (token) {
            clearInterval(tokenCheckInterval);
            authWindow.close();
            spotifyAccessToken = token;
            initializeSpotifyWithToken();
        }
    }, 1000);
}

function initializeSpotifyWithToken() {
    showNotification('Initializing Spotify connection...', 'info');
    
    // Initialize Spotify Web Playback SDK
    if (window.Spotify) {
        const player = new Spotify.Player({
            name: 'BookPro Reader',
            getOAuthToken: callback => { callback(spotifyAccessToken); },
            volume: 0.5
        });
        
        // Error handling
        player.addListener('initialization_error', ({ message }) => {
            console.error('Initialization Error:', message);
            showNotification('Failed to initialize Spotify player', 'error');
        });
        
        player.addListener('authentication_error', ({ message }) => {
            console.error('Authentication Error:', message);
            showNotification('Authentication failed. Please reconnect.', 'error');
            localStorage.removeItem('spotify_access_token');
        });
        
        player.addListener('account_error', ({ message }) => {
            console.error('Account Error:', message);
            showNotification('Account error occurred', 'error');
        });
        
        player.addListener('playback_error', ({ message }) => {
            console.error('Playback Error:', message);
            showNotification('Playback error occurred', 'error');
        });
        
        // Playback status updates
        player.addListener('player_state_changed', state => {
            updatePlayerState(state);
        });
        
        // Ready event
        player.addListener('ready', ({ device_id }) => {
            console.log('Spotify Player Ready. Device ID:', device_id);
            showNotification('Spotify connected successfully!', 'success');
            
            // Hide login, show player
            spotifyLogin.style.display = 'none';
            nowPlaying.style.display = 'flex';
            playerControls.style.display = 'flex';
            spotifyPlaylists.style.display = 'block';
            volumeControl.style.display = 'flex';
            progressContainer.style.display = 'flex';
            
            // Get user's playlists
            getUserPlaylists();
            
            // Load saved tracks
            loadSavedTracks();
            
            musicPlayerIcon.classList.add('active');
        });
        
        // Connect to the player
        player.connect();
        spotifyPlayer = player;
    } else {
        // Fallback to demo mode if SDK not loaded
        setTimeout(() => {
            spotifyLogin.style.display = 'none';
            nowPlaying.style.display = 'flex';
            playerControls.style.display = 'flex';
            spotifyPlaylists.style.display = 'block';
            volumeControl.style.display = 'flex';
            progressContainer.style.display = 'flex';
            
            // Initialize demo player
            updatePlayerState({
                paused: true,
                position: 0,
                duration: 180000,
                track_window: {
                    current_track: {
                        name: 'Demo Track',
                        artists: [{ name: 'Demo Artist' }],
                        album: { images: [{ url: '' }] }
                    }
                }
            });
            
            // Load saved tracks
            loadSavedTracks();
            
            showNotification('Spotify connected in demo mode', 'info');
            musicPlayerIcon.classList.add('active');
        }, 1500);
    }
}

function loadSavedTracks() {
    const savedTracks = getSavedTracks();
    const savedTracksList = document.getElementById('savedTracksList');
    const savedTracksSection = document.getElementById('savedTracksSection');
    
    if (savedTracks.length > 0) {
        savedTracksList.innerHTML = '';
        
        savedTracks.forEach(track => {
            const trackElement = document.createElement('div');
            trackElement.className = 'saved-track-item';
            trackElement.innerHTML = `
                <i class="fas fa-music" style="color: #22c55e;"></i>
                <div class="track-info">
                    <div class="track-title">${track.name}</div>
                    <div class="track-artist">${track.artist}</div>
                </div>
                <button class="remove-track" data-track-id="${track.id}" title="Remove">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            // Add click event to play the track
            trackElement.addEventListener('click', function(e) {
                if (!e.target.closest('.remove-track')) {
                    playSavedTrack(track);
                }
            });
            
            // Add event to remove button
            const removeBtn = trackElement.querySelector('.remove-track');
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                removeSavedTrackLocally(track.id);
                trackElement.remove();
                
                // Hide section if no tracks left
                if (savedTracksList.children.length === 0) {
                    savedTracksSection.style.display = 'none';
                }
            });
            
            savedTracksList.appendChild(trackElement);
        });
        
        savedTracksSection.style.display = 'block';
    } else {
        savedTracksSection.style.display = 'none';
    }
}

function playSavedTrack(track) {
    showNotification(`Playing saved track: ${track.name}`, 'info');
    
    // In a real implementation, this would play the track
    // For demo, we'll simulate playback
    if (spotifyPlayer) {
        // Attempt to play the track using Spotify Web API
        fetch(`https://api.spotify.com/v1/me/player/play`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${spotifyAccessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                uris: [`spotify:track:${track.id}`]
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            showNotification(`Now playing: ${track.name}`, 'success');
        })
        .catch(error => {
            console.error('Error playing saved track:', error);
            // Fallback for demo mode
            simulateTrackPlayback(track);
        });
    } else {
        // Demo mode playback
        simulateTrackPlayback(track);
    }
}

function simulateTrackPlayback(track) {
    // Update player state to show the track
    updateTrackInfo({
        name: track.name,
        artists: [{ name: track.artist }],
        album: { name: track.album, images: [] }
    });
    
    isPlaying = true;
    const playIcon = playPause.querySelector('i');
    playIcon.className = 'fas fa-pause';
    musicPlayerIcon.classList.add('active');
    
    showNotification(`Now playing: ${track.name}`, 'success');
}

function removeSavedTrackLocally(trackId) {
    // Remove from localStorage
    removeSavedTrack(trackId);
    
    // Show notification
    const savedTracks = getSavedTracks();
    if (savedTracks.length === 0) {
        document.getElementById('savedTracksSection').style.display = 'none';
    }
    
    showNotification('Track removed from saved', 'info');
}

async function getUserPlaylists() {
    try {
        const response = await fetch('https://api.spotify.com/v1/me/playlists', {
            headers: {
                'Authorization': `Bearer ${spotifyAccessToken}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            displayUserPlaylists(data.items);
        } else {
            console.error('Failed to fetch user playlists:', response.status);
        }
    } catch (error) {
        console.error('Error fetching playlists:', error);
    }
}

function displayUserPlaylists(playlists) {
    // Clear existing user playlists
    const existingUserPlaylists = playlistList.querySelectorAll('.user-playlist');
    existingUserPlaylists.forEach(el => el.remove());
    
    // Add user's playlists to the list
    playlists.slice(0, 5).forEach(playlist => {
        const playlistButton = document.createElement('button');
        playlistButton.className = 'playlist-item user-playlist';
        playlistButton.dataset.uri = playlist.id;
        playlistButton.dataset.type = 'user';
        
        playlistButton.innerHTML = `
            <i class="fas fa-music"></i>
            <span class="playlist-name">${playlist.name}</span>
            <span class="playlist-tracks">${playlist.tracks.total} tracks</span>
        `;
        
        playlistList.prepend(playlistButton);
    });
    
    if (playlists.length > 0) {
        showNotification(`Loaded ${playlists.length} playlists from your account`, 'success');
    }
}

function initializeSpotifyPlayer() {
    // This would initialize the Spotify Web Playback SDK
    // For demo, we'll simulate player initialization
    
    window.onSpotifyWebPlaybackSDKReady = () => {
        // In real implementation:
        // spotifyPlayer = new Spotify.Player({
        //     name: 'BookPro Reader',
        //     getOAuthToken: cb => { cb(spotifyAccessToken); },
        //     volume: 0.5
        // });
        
        // For demo, simulate player ready
        setTimeout(() => {
            updatePlayerState({
                paused: true,
                position: 0,
                duration: 180000,
                track_window: {
                    current_track: {
                        name: 'Peaceful Reading Music',
                        artists: [{ name: 'Ambient Study' }],
                        album: { images: [{ url: '' }] }
                    }
                }
            });
        }, 1000);
    };
}

function playSpotifyPlaylist(playlistId, playlistType = 'default') {
    if (!spotifyAccessToken) {
        showNotification('Please connect to Spotify first', 'warning');
        return;
    }
    
    let uri;
    if (playlistType === 'user') {
        uri = `spotify:user:me:playlist:${playlistId}`;
    } else {
        uri = `spotify:playlist:${playlistId}`;
    }
    
    showNotification(`Playing playlist: ${uri}`, 'success');
    
    // Transfer playback to the Web Playback SDK device
    transferPlayback();
    
    // Start playing the playlist
    if (spotifyPlayer) {
        // Use the Spotify Web API to start playback
        fetch(`https://api.spotify.com/v1/me/player/play`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${spotifyAccessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                context_uri: `spotify:playlist:${playlistId}`
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            showNotification('Now playing selected playlist', 'success');
        })
        .catch(error => {
            console.error('Error playing playlist:', error);
            showNotification('Error playing playlist. Please try again.', 'warning');
        });
    } else {
        // Fallback for demo mode
        setTimeout(() => {
            isPlaying = true;
            const playIcon = playPause.querySelector('i');
            playIcon.className = 'fas fa-pause';
            musicPlayerIcon.classList.add('active');
            
            // Update track info
            updateTrackInfo({
                name: 'Selected Playlist Track',
                artists: [{ name: 'Various Artists' }],
                album: { images: [] }
            });
        }, 500);
    }
}

function transferPlayback() {
    // Transfer playback to the Web Playback SDK device
    fetch(`https://api.spotify.com/v1/me/player`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${spotifyAccessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            device_ids: [spotifyPlayer._options.id], // This would be the actual device ID
            play: true
        })
    })
    .catch(error => {
        // Demo mode - ignore transfer errors
        console.log('Transfer playback in demo mode');
    });
}

// Update the playlist click handler to pass playlist type
function handlePlaylistClick(e) {
    const playlistItem = e.target.closest('.playlist-item');
    if (playlistItem && !e.target.closest('.playlist-action-btn')) {
        const playlistId = playlistItem.dataset.uri;
        const playlistType = playlistItem.dataset.type || 'default';
        playSpotifyPlaylist(playlistId, playlistType);
    }
}

// Save Track Feature
function saveCurrentTrack() {
    if (!spotifyAccessToken) {
        showNotification('Please connect to Spotify first', 'warning');
        return;
    }
    
    if (!currentTrack) {
        showNotification('No track is currently playing', 'info');
        return;
    }
    
    // Get the current track ID
    const trackId = currentTrack.id || getCurrentTrackId();
    
    if (!trackId) {
        showNotification('Cannot save this track', 'warning');
        return;
    }
    
    // Add to user's saved tracks
    fetch(`https://api.spotify.com/v1/me/tracks`, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${spotifyAccessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            ids: [trackId]
        })
    })
    .then(response => {
        if (response.ok) {
            showNotification(`Saved track: ${currentTrack.name || 'Unknown Track'}`, 'success');
            
            // Update button to show saved state
            const saveIcon = saveTrackBtn.querySelector('i');
            saveIcon.className = 'fas fa-heart';
            saveIcon.parentElement.style.color = '#ef4444';
            
            // Store in local saved tracks
            saveToLocalSavedTracks(trackId, currentTrack);
        } else {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .catch(error => {
        console.error('Error saving track:', error);
        
        // Fallback: save locally
        const trackId = currentTrack.id || getCurrentTrackId();
        if (trackId) {
            saveToLocalSavedTracks(trackId, currentTrack);
            showNotification('Track saved locally (offline)', 'info');
        } else {
            showNotification('Could not save track', 'warning');
        }
    });
}

function getCurrentTrackId() {
    // Extract track ID from current track object
    if (currentTrack && currentTrack.uri) {
        // URI format: spotify:track:TRACK_ID
        return currentTrack.uri.split(':')[2];
    }
    return null;
}

function saveToLocalSavedTracks(trackId, trackInfo) {
    // Store in localStorage
    let savedTracks = JSON.parse(localStorage.getItem('saved_spotify_tracks') || '[]');
    
    // Check if track already exists
    const trackExists = savedTracks.some(track => track.id === trackId);
    if (!trackExists) {
        savedTracks.push({
            id: trackId,
            name: trackInfo.name,
            artist: trackInfo.artists?.[0]?.name || 'Unknown Artist',
            album: trackInfo.album?.name || 'Unknown Album',
            added_at: new Date().toISOString()
        });
        
        localStorage.setItem('saved_spotify_tracks', JSON.stringify(savedTracks));
    }
}

// Function to get saved tracks
function getSavedTracks() {
    return JSON.parse(localStorage.getItem('saved_spotify_tracks') || '[]');
}

// Function to remove a saved track
function removeSavedTrack(trackId) {
    let savedTracks = JSON.parse(localStorage.getItem('saved_spotify_tracks') || '[]');
    savedTracks = savedTracks.filter(track => track.id !== trackId);
    localStorage.setItem('saved_spotify_tracks', JSON.stringify(savedTracks));
}

// Playlist Management Functions
function showAddPlaylistForm() {
    const playlistName = prompt('Enter playlist name:');
    if (!playlistName) return;
    
    const playlistUri = prompt('Enter Spotify playlist URI (format: playlist ID only):');
    if (!playlistUri) return;
    
    // Extract just the ID part if full URI is provided
    let playlistId = playlistUri;
    if (playlistUri.includes('spotify:playlist:')) {
        playlistId = playlistUri.split('spotify:playlist:')[1];
    } else if (playlistUri.includes('playlist/')) {
        // Handle web URLs
        const parts = playlistUri.split('playlist/');
        playlistId = parts[parts.length - 1].split('?')[0];
    }
    
    // Validate ID format (basic validation)
    if (playlistId.length < 10) {
        showNotification('Invalid playlist ID format', 'warning');
        return;
    }
    
    addCustomPlaylist(playlistName, playlistId);
}

function addCustomPlaylist(name, uri) {
    // Create playlist button
    const playlistButton = document.createElement('button');
    playlistButton.className = 'playlist-item custom-playlist';
    playlistButton.dataset.uri = uri;
    
    playlistButton.innerHTML = `
        <i class="fas fa-music"></i>
        <span class="playlist-name">${name}</span>
        <div class="playlist-actions">
            <button class="playlist-action-btn edit-btn" title="Edit">
                <i class="fas fa-edit"></i>
            </button>
            <button class="playlist-action-btn delete-btn" title="Delete">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    customPlaylistList.appendChild(playlistButton);
    customPlaylists.style.display = 'block';
    
    // Add event listeners for action buttons
    const editBtn = playlistButton.querySelector('.edit-btn');
    const deleteBtn = playlistButton.querySelector('.delete-btn');
    
    editBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        editCustomPlaylist(playlistButton, name, uri);
    });
    
    deleteBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        deleteCustomPlaylist(playlistButton);
    });
    
    showNotification(`Added playlist: ${name}`, 'success');
}

function editCustomPlaylist(button, currentName, currentUri) {
    const newName = prompt('Edit playlist name:', currentName);
    if (!newName) return;
    
    const newUri = prompt('Edit playlist URI:', currentUri);
    if (!newUri) return;
    
    if (!newUri.startsWith('spotify:playlist:')) {
        showNotification('Invalid playlist URI format', 'warning');
        return;
    }
    
    // Update button content
    button.dataset.uri = newUri;
    button.querySelector('.playlist-name').textContent = newName;
    
    showNotification(`Updated playlist: ${newName}`, 'success');
}

function deleteCustomPlaylist(button) {
    if (confirm('Are you sure you want to delete this playlist?')) {
        const playlistName = button.querySelector('.playlist-name').textContent;
        button.remove();
        
        // Hide custom playlists section if empty
        if (customPlaylistList.children.length === 0) {
            customPlaylists.style.display = 'none';
        }
        
        showNotification(`Deleted playlist: ${playlistName}`, 'info');
    }
}

function handlePlaylistClick(e) {
    const playlistItem = e.target.closest('.playlist-item');
    if (playlistItem && !e.target.closest('.playlist-action-btn')) {
        const playlistUri = playlistItem.dataset.uri;
        playSpotifyPlaylist(playlistUri);
    }
}

function updatePlayerState(state) {
    if (state) {
        isPlaying = !state.paused;
        currentTime = Math.floor(state.position / 1000);
        totalTime = Math.floor(state.duration / 1000);
        currentTrack = state.track_window?.current_track;
        
        updateTrackInfo(currentTrack);
        updateTimeDisplay();
        
        const playIcon = playPause.querySelector('i');
        playIcon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        
        if (isPlaying) {
            musicPlayerIcon.classList.add('active');
        } else {
            musicPlayerIcon.classList.remove('active');
        }
    }
}

function updateTrackInfo(track) {
    if (track) {
        currentTrackEl.textContent = track.name || 'Unknown Track';
        trackArtistEl.textContent = track.artists?.map(artist => artist.name).join(', ') || 'Unknown Artist';
        
        // Update album art
        const albumImageUrl = track.album?.images?.[0]?.url;
        if (albumImageUrl) {
            albumImage.src = albumImageUrl;
            albumImage.style.display = 'block';
            defaultAlbumIcon.style.display = 'none';
        } else {
            albumImage.style.display = 'none';
            defaultAlbumIcon.style.display = 'block';
        }
    }
}

// Override existing music player functions for Spotify integration
function togglePlayPause() {
    if (spotifyAccessToken && currentTrack) {
        // Spotify control
        if (isPlaying) {
            // Pause Spotify playback
            isPlaying = false;
            showNotification('Music paused', 'info');
        } else {
            // Resume Spotify playback
            isPlaying = true;
            showNotification('Now playing', 'success');
        }
        
        const playIcon = playPause.querySelector('i');
        playIcon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
        
        if (isPlaying) {
            musicPlayerIcon.classList.add('active');
        } else {
            musicPlayerIcon.classList.remove('active');
        }
    } else {
        // Original simulated playback
        isPlaying = !isPlaying;
        const icon = playPause.querySelector('i');
        
        if (isPlaying) {
            icon.className = 'fas fa-pause';
            musicPlayerIcon.classList.add('active');
            startPlayback();
            showNotification('Now playing: Relaxing Reading Music', 'success');
        } else {
            icon.className = 'fas fa-play';
            musicPlayerIcon.classList.remove('active');
            pausePlayback();
            showNotification('Music paused', 'info');
        }
    }
}

// Add Book Functions
function openAddBookModal() {
    addBookModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Reset form
    addBookForm.reset();
    document.getElementById('coverColor').value = '#6366f1';
    document.getElementById('colorValue').textContent = '#6366f1';
    pdfUrlGroup.style.display = 'none';
    pdfUploadGroup.style.display = 'none';
    pdfFileInput.value = '';
    fileName.textContent = 'No file selected';
    
    // Show full form by default
    document.getElementById('fullFormMode').style.display = 'block';
    document.getElementById('pdfOnlyMode').style.display = 'none';
    isPdfBook.checked = false;
    internetImportGroup.style.display = 'none';
    bookUrl.value = '';
}

function closeAddBookModal() {
    addBookModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function togglePdfFields() {
    const isPdf = isPdfBook.checked;
    
    if (isPdf) {
        // Show PDF-only mode
        document.getElementById('fullFormMode').style.display = 'none';
        document.getElementById('pdfOnlyMode').style.display = 'block';
        
        // Make sure the file upload and internet import are visible
        document.getElementById('pdfUploadGroup').style.display = 'block';
        internetImportGroup.style.display = 'block';
    } else {
        // Show full form mode
        document.getElementById('fullFormMode').style.display = 'block';
        document.getElementById('pdfOnlyMode').style.display = 'none';
        
        // Reset inputs
        pdfFileInput.value = '';
        fileName.textContent = 'No file selected';
        document.getElementById('pdfUrl').value = '';
        bookUrl.value = '';
        internetImportGroup.style.display = 'none';
    }
}

function triggerFileUpload() {
    pdfFileInput.click();
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        // Validate file type
        if (file.type !== 'application/pdf') {
            showNotification('Please select a PDF file', 'warning');
            pdfFileInput.value = '';
            fileName.textContent = 'No file selected';
            return;
        }
        
        // Validate file size (max 50MB)
        if (file.size > 50 * 1024 * 1024) {
            showNotification('File size must be less than 50MB', 'warning');
            pdfFileInput.value = '';
            fileName.textContent = 'No file selected';
            return;
        }
        
        fileName.textContent = file.name;
        showNotification(`Selected file: ${file.name}`, 'success');
    } else {
        fileName.textContent = 'No file selected';
    }
}

function handleAddBook(e) {
    e.preventDefault();
    
    // Determine which mode we're in
    const isPdf = isPdfBook.checked;
    
    if (isPdf) {
        // PDF-only mode: Only file is required, other fields are optional
        const pdfFile = pdfFileInput.files[0];
        if (!pdfFile) {
            showNotification('Please upload a PDF file', 'warning');
            return;
        }
        
        // Get optional metadata
        const title = document.getElementById('bookTitle').value.trim() || pdfFile.name.replace(/\.pdf$/i, '');
        const author = document.getElementById('bookAuthor').value.trim() || 'Unknown Author';
        
        // Validate file type
        if (pdfFile.type !== 'application/pdf') {
            showNotification('Please select a PDF file', 'warning');
            return;
        }
        
        // Process uploaded file
        const reader = new FileReader();
        reader.onload = function(e) {
            const pdfDataUrl = e.target.result;
            
            // Use a default genre and status for PDF books
            const genre = 'E-Book';
            const status = 'wishlist';
            const coverColor = '#6366f1';
            
            finishAddingPdfBook(title, author, genre, status, coverColor, pdfDataUrl);
        };
        reader.readAsDataURL(pdfFile);
        return; // Wait for file reading to complete
    } else {
        // Full form mode: Traditional book entry
        const title = document.getElementById('bookTitle').value.trim();
        const author = document.getElementById('bookAuthor').value.trim();
        const genre = document.getElementById('bookGenre').value;
        const status = document.getElementById('bookStatus').value;
        const coverColor = document.getElementById('coverColor').value;
        const content = document.getElementById('bookContent').value.trim();
        
        // Validate required fields
        if (!title || !author || !genre || !status) {
            showNotification('Please fill in all required fields', 'warning');
            return;
        }
        
        // Process regular book content
        const bookContent = content.split('\n\n').filter(chapter => chapter.trim());
        if (bookContent.length === 0) {
            showNotification('Please enter book content with chapters separated by double new lines', 'warning');
            return;
        }
        
        // Add to books array
        const newId = Math.max(...books.map(book => book.id)) + 1;
        
        const newBook = {
            id: newId,
            title: title,
            author: author,
            genre: genre,
            status: status,
            coverColor: coverColor,
            content: bookContent
        };
        
        // Add to books array
        books.push(newBook);
        
        // Update displays
        loadFeaturedBooks();
        loadLibraryBooks();
        updateAccountStats();
        
        // Close modal and reset form
        closeAddBookModal();
        addBookForm.reset();
        fileName.textContent = 'No file selected';
        
        // Show success message
        showNotification(`Successfully added "${title}" to your library!`, 'success');
    }
}

function finishAddingPdfBook(title, author, genre, status, coverColor, pdfDataUrl) {
    const bookContent = ['This is a PDF book. Click Read to view the PDF file.'];
    finishAddingBook(title, author, genre, status, coverColor, bookContent, true, pdfDataUrl);
}

function finishAddingBook(title, author, genre, status, coverColor, bookContent, isPdf, pdfDataUrl) {
    // Generate new ID
    const newId = Math.max(...books.map(book => book.id)) + 1;
    
    // Create new book object
    const newBook = {
        id: newId,
        title: title,
        author: author,
        genre: genre,
        status: status,
        coverColor: coverColor,
        content: bookContent
    };
    
    // Add PDF properties if needed
    if (isPdf) {
        newBook.isPdf = true;
        newBook.pdfUrl = pdfDataUrl || '';
    }
    
    // Add to books array
    books.push(newBook);
    
    // Update displays
    loadFeaturedBooks();
    loadLibraryBooks();
    updateAccountStats();
    
    // Close modal and reset form
    closeAddBookModal();
    addBookForm.reset();
    fileName.textContent = 'No file selected';
    
    // Show success message
    showNotification(`Successfully added "${title}" to your library!`, 'success');
}

// Update color value display
document.getElementById('coverColor').addEventListener('input', function() {
    document.getElementById('colorValue').textContent = this.value;
});

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        backgroundColor: type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#6366f1',
        color: 'white',
        borderRadius: '10px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
        zIndex: '3000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Animation on load
function animateOnLoad() {
    // Animate hero content
    document.querySelectorAll('.hero-content > *').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Animate book stack
    document.querySelectorAll('.book-book').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'rotate(-5deg) translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'rotate(-5deg)';
        }, 600 + index * 100);
    });
}

// Scroll animations
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Observe book cards
    document.querySelectorAll('.book-card').forEach(card => {
        observer.observe(card);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to close modals
    if (e.key === 'Escape') {
        if (readerModal.classList.contains('active')) {
            closeBookReader();
        }
        if (accountModal.classList.contains('active')) {
            toggleAccountModal();
        }
    }
    
    // Arrow keys for book navigation
    if (readerModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            goToPrevPage();
        } else if (e.key === 'ArrowRight') {
            goToNextPage();
        }
    }
});

// Initialize scroll animations
animateOnScroll();

// Handle window resize
window.addEventListener('resize', function() {
    if (currentBook) {
        updatePageContent();
    }
});