import './commercial.css';
import LazyVideo from "../LazyVideo/LazyVideo";
import { getVideoUrl } from "../../utils/video";

const Commercial = () => {
    return (
        <div className="commercial">
            <h1 className="commercial-txt">Branding Works</h1>
            <p className="commDes">crafted to communicate brand identity,<br/>showcase products and services and create<br/>engaging visual experiences</p>

            <div className="Commercialvideo-container">
                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main37.mp4" poster="/img/Main37-TN-New.png" />
                    <img src="/img/Main37-Logo.png" alt="Main37 logo" className="Commercialvideo-logo" />
                </div>

                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main32.mp4" poster="/img/Main32-TN-New.png" />
                    <img src="/img/Main32-Logo.png" alt="Main32 logo" className="Commercialvideo-logo" />
                </div>

                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main33.mp4" poster="/img/Main33-TN-New.png" />
                    <img src="/img/Main33-Logo.png" alt="Main33 logo" className="Commercialvideo-logo" />
                </div>
            </div>

            <div className="Commercialvideo-container">
                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main36.mp4" poster="/img/Main36-TN-New.png" />
                    <img src="/img/Main36-Logo.png" alt="Main36 logo" className="Commercialvideo-logo" />
                </div>

                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main35.mp4" poster="/img/Main35-TN-New.png" />
                    <img src="/img/Main35-Logo.png" alt="Main35 logo" className="Commercialvideo-logo" />
                </div>

                <div className="Commercialvideo-card">
                    <LazyVideo src="/video/Main5.mp4" poster="/img/Main5-TN-New.jpeg" />
                    <img src="/img/Main5-Logo.png" alt="Main5 logo" className="Commercialvideo-logo" />
                </div>
            </div>

            <div className="logoS">
                <div className="logoS-images">
                    <img
                        src="/img/commercial_logo1.png"
                        alt="Increff icon"
                        className="er1"
                    />

                    <img
                        src="/img/commercial_logo2.png"
                        alt="Increff wordmark"
                        className="er"
                    />
                </div>

                <p className="commercialDes">
                    Instead of traditional edit, I used story telling<br />
                    to create a storytelling. I imagined the video<br />
                    as the short film with teal and orange.
                </p>
            </div>

            <video
                poster="/img/skyFall-TN.png"
                src={getVideoUrl("/video/Skywall.mp4")}
                className="studioVideo"
                controls
                muted
            ></video>
        </div>
    );
};

export default Commercial;