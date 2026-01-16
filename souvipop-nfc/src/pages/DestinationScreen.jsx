import { useState } from "react";

export default function DestinationScreen() {
    const [play, setPlay] = useState(false);

    return (
        <div style={{ padding: 24 }}>
            <h1 className="fade-in">🇧🇷 Cristo Redentor</h1>
            <p className="fade-in delay-1">
                Río de Janeiro · 7 Wonders Collection
            </p>

            {!play && (
                <button
                    className="fade-in delay-2 pulse"
                    onClick={() => setPlay(true)}
                    style={{
                        marginTop: 24,
                        padding: "14px 20px",
                        borderRadius: 16,
                        fontSize: 16,
                        border: "none",
                        background: "#111",
                        color: "#fff",
                    }}
                >
                    ▶ Reproducir recuerdos
                </button>
            )}

            {play && (
                <iframe
                    className="fade-in"
                    src="https://open.spotify.com/embed/playlist/6yh47VT71AlOpI5W0lK8vP"
                    width="100%"
                    height="352"
                    style={{ marginTop: 24, borderRadius: 12 }}
                    allow="autoplay; encrypted-media"
                />
            )}
        </div>
    );
}
