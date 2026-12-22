import { useEffect, useRef } from "react";
import styled from "styled-components";
import { asset } from "../assets/asset";
import { reducedMotion } from "../Trailers/useTrailer";

// About three minutes in the life of a programmer, then it starts again.
// Every clip begins in the pose in which the clip before it ends.
const scene = [
  ["walk", 5],
  ["floor-in", 1],
  ["floor-loop", 2],
  ["floor-out", 1],
  ["walk", 5],
  ["stand", 1],
  ["walk", 5],
  ["pouf", 1],
  ["walk", 5],
  ["sip", 1],
  ["walk", 5],
  ["stand", 1],
].flatMap(([name, times]) => Array(times).fill(name));

const file = (name) => asset(`/Image/ImgHero/scene/${name}.mp4`);

// The free space between the menu and the contacts. Hidden on low windows and on phones.
const Room = styled.figure`
  container-type: size;
  flex: 1 1 0;
  min-height: 0;
  margin: 0 -20px;

  div {
    position: relative;
    height: min(100cqh, 330px);
    aspect-ratio: 2 / 3;
    margin: max(0px, (100cqh - 330px) / 2) auto 0;
    /* the white video background melts into the page */
    mix-blend-mode: multiply;
  }

  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: #fff;
    filter: brightness(1.025);
    transition: opacity 0.12s linear;
  }

  @container (max-height: 130px) {
    div {
      display: none;
    }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

// Two videos take turns: while one plays, the other one loads the next clip, so there is no gap
export default function Walker() {
  const first = useRef(null);
  const second = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let [now, next] = [first.current, second.current];
    let index = 0;
    let stopped = false;

    const load = (video, step) => {
      const src = file(scene[step % scene.length]);
      if (video.getAttribute("src") === src) video.currentTime = 0;
      else video.src = src;
    };

    const change = async () => {
      const old = now;
      try {
        await next.play();
      } catch {
        return;
      }
      if (stopped) return;
      next.style.zIndex = 2;
      old.style.zIndex = 1;
      next.style.opacity = 1;
      [now, next] = [next, old];
      index += 1;
      // The new clip fades in over the last picture of the old one
      setTimeout(() => {
        if (stopped) return;
        next.style.opacity = 0;
        load(next, index + 1);
      }, 250);
    };

    const videos = [now, next];
    videos.forEach((video) => video.addEventListener("ended", change));
    // A browser can stop the scene while the tab is hidden
    const wake = () => {
      if (document.hidden) return;
      if (now.ended) change();
      else now.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", wake);
    now.style.zIndex = 2;
    next.style.opacity = 0;
    now.play().catch(() => {});
    load(next, 1);

    return () => {
      stopped = true;
      document.removeEventListener("visibilitychange", wake);
      videos.forEach((video) => {
        video.removeEventListener("ended", change);
        video.pause();
      });
    };
  }, []);

  return (
    <Room
      role="img"
      aria-label="3D character of Kausar: she walks with a coffee, sits down with her laptop, programs and walks on"
    >
      <div>
        <video ref={second} muted playsInline preload="auto" aria-hidden="true" />
        <video
          ref={first}
          src={file("walk")}
          poster={asset("/Image/ImgHero/scene/walk.webp")}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
    </Room>
  );
}
