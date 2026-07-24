// ============ SPOTIFY API CONFIG ==http://127.0.0.1:5500/callback==========
const SPOTIFY_CONFIG = {
    clientId: '6a1dd5a1787c4f36b17f9d9839eacfa1', // Get from https://developer.spotify.com
    redirectUri: 'http://127.0.0.1:5500/callback',
    scopes: ['user-read-private', 'user-read-email', 'user-library-read', 'user-library-modify', 'playlist-modify-public', 'playlist-modify-private'],
    getAuthUrl() { return `https://accounts.spotify.com/authorize?response_type=code&client_id=${this.clientId}&redirect_uri=${encodeURIComponent(this.redirectUri)}&scope=${encodeURIComponent(this.scopes.join(' '))}` }
};

// ============ AUTH SYSTEM ============
const auth = {
    users: JSON.parse(localStorage.getItem('users')) || {},
    current: JSON.parse(sessionStorage.getItem('currentUser')) || null,
    
    login() {
        const email = document.getElementById('userEmail').value;
        const pass = document.getElementById('userPassword').value;
        if (!email || !pass) return alert('Fill all fields');
        if (!this.users[email] || this.users[email].password !== pass) return alert('Invalid credentials');
        this.setUser(email);
    },
    
    register() {
        const email = document.getElementById('userEmail').value;
        const pass = document.getElementById('userPassword').value;
        if (!email || !pass) return alert('Fill all fields');
        if (this.users[email]) return alert('User exists');
        this.users[email] = { password: pass, liked: [], playlists: {}, email };
        localStorage.setItem('users', JSON.stringify(this.users));
        this.setUser(email);
    },
    
    setUser(email) {
        this.current = this.users[email];
        sessionStorage.setItem('currentUser', JSON.stringify(this.current));
        document.getElementById('authModal').classList.remove('active');
        document.getElementById('mainApp').style.display = 'flex';
        document.getElementById('userName').textContent = email.split('@')[0];
        app.loadPlaylists();
    },
    
    spotifyLogin() {
        window.location.href = SPOTIFY_CONFIG.getAuthUrl();
    },
    
    logout() {
        sessionStorage.clear();
        location.reload();
    }
};

// ============ MUSIC DATABASE ============
const musicDB = {
    tracks: [
        { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: 200, cover: 'https://via.placeholder.com/200/FF006E/FFFFFF?text=Blinding', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', lyrics: 'I cant sleep until I feel your touch...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 2, title: 'Shape of You', artist: 'Ed Sheeran', duration: 233, cover: 'https://via.placeholder.com/200/0072BB/FFFFFF?text=Shape', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', lyrics: 'The club isnt the best place to find a lover...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 3, title: 'Heat Waves', artist: 'Glass Animals', duration: 239, cover: 'https://via.placeholder.com/200/FF5722/FFFFFF?text=Heat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', lyrics: 'Road shimmer, wiggling the vision...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 4, title: 'Anti-Hero', artist: 'Taylor Swift', duration: 201, cover: 'https://via.placeholder.com/200/6A0572/FFFFFF?text=Anti-Hero', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', lyrics: 'Its me, hi, Im the problem...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 5, title: 'Levitating', artist: 'Dua Lipa', duration: 203, cover: 'https://via.placeholder.com/200/00D9FF/FFFFFF?text=Levitating', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', lyrics: 'If you wanna run away with me...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 6, title: 'Watermelon Sugar', artist: 'Harry Styles', duration: 173, cover: 'https://via.placeholder.com/200/76FF03/FFFFFF?text=Watermelon', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', lyrics: 'Tastes like strawberries on a summer evening...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 7, title: 'bad guy', artist: 'Billie Eilish', duration: 194, cover: 'https://via.placeholder.com/200/1A1A1A/FFFFFF?text=bad+guy', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', lyrics: 'I wanna be your toxic\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 8, title: 'Good as Hell', artist: 'Lizzo', duration: 178, cover: 'https://via.placeholder.com/200/FFB6C1/FFFFFF?text=Good', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', lyrics: 'If you had a bad day, take a seat on the attitude removal chair...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 9, title: 'Bohemian Rhapsody', artist: 'Queen', duration: 355, cover: 'https://via.placeholder.com/200/FFD700/000000?text=Bohemian', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', lyrics: 'Mama, just killed a man...\n(Demo Lyrics)\nThis is a placeholder' },
        { id: 10, title: 'Imagine', artist: 'John Lennon', duration: 183, cover: 'https://via.placeholder.com/200/87CEEB/FFFFFF?text=Imagine', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', lyrics: 'Imagine all the people living life in peace...\n(Demo Lyrics)\nThis is a placeholder' }
    ],
    
    search(q) {
        return this.tracks.filter(t => t.title.toLowerCase().includes(q.toLowerCase()) || t.artist.toLowerCase().includes(q.toLowerCase()));
    }
};

// ============ PLAYER ============
const player = {
    current: null,
    queue: [],
    index: 0,
    playing: false,
    repeat: 0,
    shuffle: false,
    audio: document.getElementById('audio'),
    
    play(track) {
        this.current = track;
        this.audio.src = track.url;
        this.audio.play();
        this.playing = true;
        document.getElementById('playPauseBtn').innerHTML = '<i class="fas fa-pause"></i>';
        document.getElementById('playerTrack').textContent = track.title;
        document.getElementById('playerArtist').textContent = track.artist;
        document.getElementById('playerAlbum').src = track.cover;
        this.updateUI();
        this.markPlaying();
    },
    
    togglePlay() {
        if (!this.current) this.play(musicDB.tracks[0]);
        else this.playing ? this.audio.pause() : this.audio.play();
        this.playing = !this.playing;
        document.getElementById('playPauseBtn').innerHTML = this.playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
    },
    
    next() {
        if (this.queue.length === 0) return;
        this.index = this.shuffle ? Math.floor(Math.random() * this.queue.length) : (this.index + 1) % this.queue.length;
        this.play(this.queue[this.index]);
    },
    
    prev() {
        if (this.queue.length === 0) return;
        this.index = (this.index - 1 + this.queue.length) % this.queue.length;
        this.play(this.queue[this.index]);
    },
    
    toggleRepeat() {
        this.repeat = (this.repeat + 1) % 3;
        document.getElementById('repeatBtn').style.color = this.repeat ? '#1DB954' : '#B3B3B3';
    },
    
    toggleShuffle() {
        this.shuffle = !this.shuffle;
        document.getElementById('shuffleBtn').style.color = this.shuffle ? '#1DB954' : '#B3B3B3';
    },
    
    toggleLike() {
        if (!this.current) return;
        const idx = auth.current.liked.indexOf(this.current.id);
        idx === -1 ? auth.current.liked.push(this.current.id) : auth.current.liked.splice(idx, 1);
        localStorage.setItem('users', JSON.stringify(auth.users));
        document.getElementById('likeBtn').innerHTML = idx === -1 ? '<i class="fas fa-heart" style="color:#1DB954"></i>' : '<i class="far fa-heart"></i>';
    },
    
    showLyrics() {
        if (!this.current) return;
        document.getElementById('lyricsTitle').textContent = `${this.current.title} - ${this.current.artist}`;
        document.getElementById('lyricsText').textContent = this.current.lyrics || 'Lyrics not available';
        document.getElementById('lyricsModal').classList.add('active');
    },
    
    markPlaying() {
        document.querySelectorAll('.track-item').forEach(el => el.classList.remove('playing'));
        document.querySelectorAll('.track-item').forEach(el => {
            if (el.textContent.includes(this.current.title)) el.classList.add('playing');
        });
    },
    
    updateUI() {
        const progressEl = document.querySelector('.progress > *');
        const currentTimeEl = document.getElementById('currentTime');
        const durationEl = document.getElementById('duration');
        
        this.audio.ontimeupdate = () => {
            const percent = (this.audio.currentTime / this.audio.duration) * 100;
            progressEl.style.width = percent + '%';
            currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        };
        
        this.audio.onloadedmetadata = () => {
            durationEl.textContent = this.formatTime(this.audio.duration);
        };
        
        this.audio.onended = () => {
            if (this.repeat === 2) { this.audio.currentTime = 0; this.audio.play(); }
            else this.next();
        };
        
        document.getElementById('volume').oninput = (e) => this.audio.volume = e.target.value / 100;
        document.getElementById('progress').onclick = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            this.audio.currentTime = percent * this.audio.duration;
        };
    },
    
    formatTime(s) {
        return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    }
};

// ============ APP ============
const app = {
    currentPlaylist: null,
    
    init() {
        if (!auth.current) document.getElementById('authModal').classList.add('active');
        else {
            document.getElementById('mainApp').style.display = 'flex';
            document.getElementById('userName').textContent = auth.current.email.split('@')[0];
            this.loadPlaylists();
            this.showHome();
        }
    },
    
    loadPlaylists() {
        const list = document.getElementById('playlistsList');
        list.innerHTML = '';
        Object.entries(auth.current.playlists).forEach(([name, pl]) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            item.textContent = name;
            item.onclick = () => this.showPlaylist(name);
            list.appendChild(item);
        });
    },
    
    createPlaylist() {
        const name = document.getElementById('playlistNameInput').value;
        const desc = document.getElementById('playlistDescInput').value;
        if (!name) return alert('Enter playlist name');
        auth.current.playlists[name] = { tracks: [], description: desc };
        localStorage.setItem('users', JSON.stringify(auth.users));
        this.loadPlaylists();
        this.closeModal();
        document.getElementById('playlistNameInput').value = '';
        document.getElementById('playlistDescInput').value = '';
    },
    
    showCreatePlaylist() {
        document.getElementById('createPlaylistModal').classList.add('active');
    },
    
    showPlaylist(name) {
        this.currentPlaylist = name;
        document.getElementById('playlistName').textContent = name;
        document.getElementById('playlistDesc').textContent = auth.current.playlists[name].description || '';
        const tracks = auth.current.playlists[name].tracks.map(id => musicDB.tracks.find(t => t.id === id)).filter(Boolean);
        player.queue = tracks;
        this.renderTracks(document.getElementById('playlistTracks'), tracks);
        this.showPage('playlistPage');
    },
    
    showHome() {
        const html = `<div class="featured-grid">${musicDB.tracks.map((t, i) => `
            <div class="featured-card" onclick="player.queue=${JSON.stringify(musicDB.tracks)}; player.index=${i}; player.play(musicDB.tracks[${i}]);">
                <img src="${t.cover}">
                <h3>${t.title}</h3>
                <p>${t.artist}</p>
            </div>
        `).join('')}</div>`;
        document.getElementById('homeContent').innerHTML = html;
        this.showPage('homePage');
    },
    
    showSearch() {
        const q = document.getElementById('searchInput').value;
        const results = musicDB.search(q);
        player.queue = results;
        this.renderTracks(document.getElementById('searchResults'), results);
        this.showPage('searchPage');
    },
    
    showLiked() {
        const liked = auth.current.liked.map(id => musicDB.tracks.find(t => t.id === id)).filter(Boolean);
        player.queue = liked;
        this.renderTracks(document.getElementById('likedTracks'), liked);
        this.showPage('likedPage');
    },
    
    renderTracks(container, tracks) {
        if (tracks.length === 0) { container.innerHTML = '<p style="color:#B3B3B3">No tracks found</p>'; return; }
        container.innerHTML = tracks.map((t, i) => `
            <div class="track-item" onclick="player.index=${i}; player.play(${JSON.stringify(t).replace(/"/g, '&quot;')})">
                <img src="${t.cover}">
                <div class="track-info">
                    <h4>${t.title}</h4>
                    <p>${t.artist}</p>
                </div>
                <div class="track-duration">${player.formatTime(t.duration)}</div>
            </div>
        `).join('');
    },
    
    showPage(name) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(name).classList.add('active');
    },
    
    closeModal() {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    },
    
    toggleTheme() {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', document.documentElement.classList.contains('dark'));
    }
};

// ============ EVENTS ============
document.getElementById('searchInput').addEventListener('keyup', () => app.showSearch());
document.addEventListener('DOMContentLoaded', () => app.init());

// Load theme
if (localStorage.getItem('theme') === 'true') document.documentElement.classList.add('dark');
