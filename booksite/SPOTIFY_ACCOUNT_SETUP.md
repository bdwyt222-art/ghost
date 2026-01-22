# Connecting Your Personal Spotify Account

## Setting Up Spotify OAuth Integration

To connect your personal Spotify account and access your playlists, you'll need to set up a Spotify Developer application.

### Step 1: Create a Spotify Developer Account
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "CREATE AN APP"
4. Enter app details:
   - Application name: "BookPro Reader"
   - Application description: "A reading companion with Spotify integration"
5. Click "CREATE"

### Step 2: Configure Your Application
1. After app creation, click on your app
2. Click "EDIT SETTINGS"
3. In "Redirect URIs", add your website URL:
   - For local development: `http://localhost:8000` or `file:///*`
   - For deployed sites: your actual domain
4. Click "ADD"
5. Click "SAVE"

### Step 3: Update the Code
1. In `script.js`, find the `connectToSpotify()` function
2. Replace `'YOUR_SPOTIFY_CLIENT_ID'` with your actual Client ID
3. The Client ID is shown on your app dashboard

### Step 4: Update Redirect URI
In the `connectToSpotify()` function, update the redirect URI to match what you entered in step 2.

## Using Your Connected Account

Once configured, you can:
- Access your personal playlists
- Play your saved music
- Add your own playlists to the player
- Control playback directly from the reader

## Important Security Notes

- Keep your Client ID secret
- For production use, implement proper backend authentication
- The current implementation stores tokens in localStorage (not suitable for production)
- Always use HTTPS in production environments

## Troubleshooting

### Common Issues:
1. **"Invalid redirect URI"**: Make sure the URI matches exactly what you registered
2. **"Authorization failed"**: Check that your app has the required scopes enabled
3. **"Playback not working"**: Ensure you're using Spotify Premium

### Required Scopes:
The application requests these Spotify scopes:
- `streaming` - For audio streaming
- `user-read-private` - To read user's profile
- `user-read-email` - To read email
- `user-library-read` - To read saved tracks/albums
- `user-library-modify` - To modify saved tracks/albums
- `user-read-playback-state` - To read playback state
- `user-modify-playback-state` - To modify playback
- `user-read-currently-playing` - To read current track

## Example Code Update:

In `script.js`, replace:
```javascript
const clientId = 'YOUR_SPOTIFY_CLIENT_ID';
```

With your actual Client ID:
```javascript
const clientId = 'abcd1234efgh5678ijkl9012';
```

After setting up your Spotify Developer account and updating the code, the "Connect to Spotify" button will allow you to log in with your personal account and access your playlists directly.