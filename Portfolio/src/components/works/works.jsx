import React, { useState, useEffect } from "react";
import LazyVideo from "../LazyVideo/LazyVideo";
import "./works.css";

const EXTENSIONS = ["jpeg", "png", "jpg"];

const posterCandidates = (...bases) =>
  bases.flatMap(base => EXTENSIONS.map(ext => `${base}.${ext}`));

const loadFirstPoster = candidates =>
  candidates.reduce(
    (chain, url) =>
      chain.then(
        found =>
          found ||
          new Promise(resolve => {
            const img = new Image();
            img.onload = () => resolve(url);
            img.onerror = () => resolve(null);
            img.src = url;
          })
      ),
    Promise.resolve(null)
  );

const videos = [

  ...[1,2].map(n => ({
    src: `/video/IronMan${n}.mp4`,
    posters: [`/img/IronMan${n}-TN-New.png`]
  })),
  ...[
    38,30,31,32,29,33,35,36,39,40,41,42,43,20,21,22,10,6,27,17,11,18,19,3,7,13,2,5,14,4,
    1,16,12,8,9,24,25,26,15,37
  ].map(n => ({
    src: `/video/Main${n}.mp4`,
    posters: posterCandidates(`/img/Main${n}-TN-New`, `/img/Main${n}-TN`)
  })),

  ...[1,2,3,4,5].map(n => ({
    src: `/video/Wedding${n}-New.mp4`,
    posters: posterCandidates(`/img/Wedding0${n}-TN`)
  })),

  ...[2,3,4].map(n => ({
    src: `/video/Wedding${n}.mp4`,
    posters: posterCandidates(`/img/Wedding${n}-TN-New`)
  })),

  ...[1,2,3,4,5,6].map(n => ({
    src: `/video/Onam${n}.mp4`,
    posters: posterCandidates(`/img/Onam${n}-TN-New`)
  })),

  ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => ({
    src: `/video/Stories${n}.mp4`,
    posters: posterCandidates(`/img/Str${n}-TN-New`)
  }))
];

const Works = () => {
  const [posterList, setPosterList] = useState([]);

  useEffect(() => {
    let cancelled = false;

    Promise.all(videos.map(video => loadFirstPoster(video.posters))).then(
      list => {
        if (!cancelled) setPosterList(list);
      }
    );

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="works">
      <div className="video-container">
        {videos.map(({ src }, index) => (
          <div className="Wcard" key={src}>
            <LazyVideo
              src={src}
              poster={posterList[index] || undefined}
              controls
              muted
              loop
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;