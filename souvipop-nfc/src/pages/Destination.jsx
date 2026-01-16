import { useParams } from "react-router-dom";
import { destinations } from "../data/destinations";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Playlist from "../components/Playlist";
import Footer from "../components/Footer";
import SpotifyPlaylist from "../components/SpotifyPlaylist";

export default function Destination() {
    const { slug } = useParams();
    const data = destinations[slug];

    if (!data) {
        return <p style={{ padding: 20 }}>Destino no encontrado</p>;
    }

    return (
        <>
            <Hero
                title={data.title}
                subtitle={data.subtitle}
                date={data.date}
                image={data.hero}
            />

            <Gallery photos={data.photos} />
            {/* <Playlist url={data.playlist} /> */}
            <SpotifyPlaylist />
            <Footer />
        </>
    );
}
