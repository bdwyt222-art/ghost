# Spotify Integration Instructions

## How to Use Spotify with BookPro

### Getting Started
1. Click the **🎵 music icon** in the header to open the music player
2. Click **"Connect to Spotify"** to authenticate your account
3. Once connected, you'll see:
   - Current track information
   - Playback controls
   - Pre-made reading playlists
   - Volume and progress controls

### Features
- **Spotify Authentication**: Secure OAuth connection to your Spotify account
- **Playlist Selection**: Choose from curated reading playlists
- **Real-time Playback**: Control Spotify playback directly from the reader
- **Track Information**: See album art, track name, and artist
- **Progress Tracking**: Monitor current playback position

### Reading Playlists Included
1. **Peaceful Reading** - Calm ambient music for focused reading
2. **Ambient Study** - Background music designed for studying
3. **Focus Flow** - Instrumental tracks to enhance concentration

### Controls
- **▶️ Play/Pause**: Start or stop current track
- **⏮ Previous**: Skip to previous track
- **⏭ Next**: Skip to next track
- **🔊 Volume**: Adjust playback volume
- **プログレスバー**: Seek through current track

### Technical Implementation
This uses the **Spotify Web Playback SDK** which allows:
- Direct browser-based music playback
- Real-time player state synchronization
- High-quality audio streaming
- Cross-device compatibility

### Note
For full Spotify functionality, you'll need:
- A Spotify Premium account
- Valid Spotify Developer credentials
- Proper OAuth implementation
- HTTPS hosting (required by Spotify)

The current implementation includes a demo mode that simulates the Spotify connection for testing purposes.