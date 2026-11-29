import React from 'react';
import './fitness.css';
import LazyVideo from "../LazyVideo/LazyVideo";

const Fitness = () =>{
    return(
        <div className="fitness">
            <h1 className="fitness-txt">Fitness Cult</h1>
            <p className="fitnessDes">Lights, transitions, and a whole lot of vision.</p>
            <div className="fitness-intro-video">
                <LazyVideo src="/video/IronMan1.mp4" poster="/img/IronMan1-TN-New.png"/>
            </div>
        <div className="Fitnessvideo-container">
            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main7.mp4" poster="/img/Main7-TN-New.jpeg"/>
                <h1 className="creatorName">DLoki</h1>
                <h1 className="creatorDes">When strength meets storytelling.</h1>
            </div>

            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main38.mp4" poster="/img/Main38-TN-New.png"/>
                <h1 className="creatorName">TheHook</h1>
                <h1 className="creatorDes">Strength Beyond Limits.</h1>
            </div>

            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main13.mp4" poster="/img/Main13-TN-New.jpeg"/>
                <h1 className="creatorName">Gaythri</h1>
                <h1 className="creatorDes">Lights, transitions, and a whole lot of vision</h1>
            </div>
        </div>
        <div className="Fitnessvideo-container">
            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main29.mp4" poster="/img/Main29-TN-New.png"/>
                <h1 className="creatorName">BanuChandran</h1>
                <h1 className="creatorDes">Built Through Discipline.</h1>
            </div>

            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main30.mp4" poster="/img/Main30-TN-New.png"/>
                <h1 className="creatorName">Kanjanan</h1>
                <h1 className="creatorDes">Pushing Human Limits.</h1>
            </div>

            <div className="Fitnessvideo-card">
                <LazyVideo src="/video/Main31.mp4" poster="/img/Main31-TN-New.png"/>
                <h1 className="creatorName">Redbull</h1>
                <h1 className="creatorDes">Beyond Every Limit.</h1>
            </div>
        </div>
        </div>
    )
}

export default Fitness