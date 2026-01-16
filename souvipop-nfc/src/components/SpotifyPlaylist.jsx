export default function SpotifyPlaylist() {
    return (
        <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
            <iframe
                style={{ borderRadius: "12px" }}
                src="https://open.spotify.com/embed/playlist/6yh47VT71AlOpI5W0lK8vP?utm_source=generator"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Playlist"
            />
        </div>
    );
}
