export default function Playlist({ url }) {
    return (
        <section className="fade-in">
            <h3>🎧 Playlist del viaje</h3>
            <iframe src={url} allow="encrypted-media" />
        </section>
    );
}
