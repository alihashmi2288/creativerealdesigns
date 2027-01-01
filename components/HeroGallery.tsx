"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { Pause, Play } from "lucide-react";
import SoundNavLink from "@/components/SoundNavLink";
import { useHydratedReducedMotion } from "@/components/MotionPrimitives";
import { heroGallery, type HeroTile } from "@/lib/hero-gallery";
import { createCurvedWall, type CurvedWall, type WallPanel } from "@/lib/curved-wall";

/*
 * Every length below is measured in tile heights, so the wall keeps its shape
 * at any size. The height itself (--h), the curve (--r) and the camera are set
 * per screen size in theme.css under .cr-wall.
 *
 * The links are flat CSS 3D tiles, which is all a browser can do on its own.
 * When WebGL is available, lib/curved-wall.ts draws them properly bent, lit and
 * reflected, and the flat links stay underneath for clicks and the keyboard.
 */
const GAP = 0.08;
const LARGE = 1.6;
const SMALL = ((1 - GAP) / 2) * 1.6;
/** Tile heights per second. */
const SPEED = 0.15;
/** Furthest angle, in radians, at which a column can still be on screen. */
const EDGE = 1.5;
/** Matches --r on desktop, for the first paint before the page is measured. */
const FIRST_RADIUS = 2.2;
/** How far the camera follows the mouse, in tile heights. */
const LOOK_X = 0.2;
const LOOK_Y = 0.07;

const columns = (() => {
  let end = 0;
  return heroGallery.map((tiles) => {
    const width = tiles.length === 1 ? LARGE : SMALL;
    const center = end + width / 2;
    end += width + GAP;
    return { tiles, width, center };
  });
})();
const LOOP = columns.reduce((sum, c) => sum + c.width + GAP, 0);
const START = columns[0].center;

/** Every tile in page order, with its place on its column. */
const tiles = columns.flatMap(({ tiles, width }, column) =>
  tiles.map((tile, row) => ({
    tile,
    column,
    width,
    height: tiles.length === 1 ? 1 : (1 - GAP) / 2,
    y: tiles.length === 1 ? 0 : (row === 0 ? 1 : -1) * ((1 + GAP) / 4),
  }))
);

/** Shortest signed distance around the loop. */
const wrap = (distance: number) =>
  ((((distance + LOOP / 2) % LOOP) + LOOP) % LOOP) - LOOP / 2;

/** Puts a column on the inside of a cylinder, `distance` along the wall. */
const place = (distance: number) => {
  const radius = "calc(var(--h) * var(--r))";
  return `translateZ(${radius}) rotateY(calc(${(-distance).toFixed(4)} * 1rad / var(--r))) translateZ(calc(var(--h) * var(--r) * -1))`;
};

/** Paints a tile, its pictures and its label, onto one image for the curved wall. */
function paintTile(link: HTMLElement, aspect: number, width: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round(width / aspect);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const { height } = canvas;
  // Layout sizes ignore 3D transforms, so they map straight onto the picture.
  const scale = width / link.offsetWidth;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = getComputedStyle(link).backgroundColor;
  ctx.fillRect(0, 0, width, height);

  link.querySelectorAll("img").forEach((img) => {
    const w = img.offsetWidth * scale;
    const h = img.offsetHeight * scale;
    const fit = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const fullWidth = img.naturalWidth * fit;
    const fullHeight = img.naturalHeight * fit;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(
      img.offsetLeft * scale,
      img.offsetTop * scale,
      w,
      h,
      parseFloat(getComputedStyle(img).borderTopLeftRadius) * scale || 0
    );
    ctx.clip();
    // Whole picture, clipped above. A source crop would be wrong for srcset images.
    ctx.drawImage(
      img,
      img.offsetLeft * scale + (w - fullWidth) / 2,
      img.offsetTop * scale + (h - fullHeight) / 2,
      fullWidth,
      fullHeight
    );
    ctx.restore();
  });

  const label = link.lastElementChild as HTMLElement;
  const style = getComputedStyle(label);
  const [x, y, w, h] = [label.offsetLeft, label.offsetTop, label.offsetWidth, label.offsetHeight].map(
    (n) => n * scale
  );
  ctx.fillStyle = style.backgroundColor;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = style.color;
  ctx.font = `${style.fontWeight} ${parseFloat(style.fontSize) * scale}px ${style.fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label.textContent ?? "", x + w / 2, y + h / 2 + scale * 0.5);
  return canvas;
}

function Tile({ tile, large, eager }: { tile: HeroTile; large: boolean; eager: boolean }) {
  const phones = tile.images.length > 1;
  return (
    <SoundNavLink
      href={tile.href}
      draggable={false}
      aria-label={`${tile.title}, ${tile.label.toLowerCase()}`}
      className="group relative block min-h-0 flex-1 overflow-hidden rounded-[10px] bg-[#003c33] shadow-[0_10px_28px_rgba(23,23,28,0.14)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#ff7759] focus-visible:ring-offset-2 sm:rounded-[14px]"
    >
      <span className={phones ? "flex h-full justify-center gap-[4%] px-[7%] pt-[6%]" : "block h-full"}>
        {tile.images.map((image, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={image.src}
            src={image.src}
            srcSet={image.srcSet}
            sizes={
              large
                ? "(min-width: 1024px) 36vw, (min-width: 640px) 52vw, 76vw"
                : "(min-width: 1024px) 17vw, (min-width: 640px) 24vw, 36vw"
            }
            alt=""
            draggable={false}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={
              phones
                ? `aspect-[360/782] w-0 flex-1 self-start rounded-[8px] sm:rounded-[12px] ${i === 1 ? "" : "mt-[7%]"}`
                : "h-full w-full object-cover"
            }
          />
        ))}
      </span>
      <span className="absolute bottom-[6px] left-[6px] rounded-full bg-[#17171c] px-2 py-0.5 font-sans text-[11px] font-medium leading-4 text-white sm:bottom-2 sm:left-2 sm:text-xs">
        {tile.label}
      </span>
    </SoundNavLink>
  );
}

/** Our work on the inside of a slowly turning curved wall. Drag, swipe or pause it. */
export default function HeroGallery() {
  const reduceMotion = useHydratedReducedMotion();
  /** null until the visitor presses the button, then their choice wins. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;
  /** Tiles waiting off screen load once the page itself is done. */
  const [loadAll, setLoadAll] = useState(false);

  /** True once the curved wall is drawn. Until then the flat tiles show. */
  const [live, setLive] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const columnRefs = useRef<(HTMLLIElement | null)[]>([]);
  const frame = useRef(0);
  const wake = useRef<() => void>(() => {});
  const state = useRef({
    position: START,
    speed: 0,
    playing: false,
    hovering: false,
    onScreen: true,
    /** Where to glide to, so the tile focused by keyboard is in the center. */
    target: null as number | null,
    drag: null as null | { id: number; x: number; from: number; moved: boolean; lastX: number; lastTime: number },
    ignoreClick: false,
    radius: FIRST_RADIUS,
    distance: 3.3,
    cameraY: 0.35,
    middle: 0.64,
    unit: 1,
    width: 1,
    height: 1,
    reduceMotion: false,
    /** Camera offset that follows the mouse: where it is, and where it is going. */
    look: { x: 0, y: 0, toX: 0, toY: 0 },
    /** Tiles under the mouse or keyboard focus, and how far each has risen. */
    hovered: -1,
    focused: -1,
    lifts: tiles.map(() => 0),
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const s = state.current;
    let last = 0;
    let wall: CurvedWall | null = createCurvedWall(canvas);

    const draw = () => {
      columns.forEach((column, i) => {
        const el = columnRefs.current[i];
        if (!el) return;
        const distance = wrap(column.center - s.position);
        el.style.transform = place(distance);
        const visible = Math.abs(distance) < s.radius * EDGE;
        el.style.opacity = visible ? "1" : "0";
        el.style.pointerEvents = visible ? "" : "none";
      });
      stage.style.setProperty("--look-x", s.look.x.toFixed(4));
      stage.style.setProperty("--look-y", s.look.y.toFixed(4));
      wall?.draw(
        {
          radius: s.radius,
          distance: s.distance,
          cameraX: s.look.x,
          cameraY: s.cameraY + s.look.y,
          unit: s.unit,
          width: s.width,
          height: s.height,
          middle: s.middle * s.unit,
        },
        tiles.map(({ column, y, width, height }, i): WallPanel | null => {
          const arc = wrap(columns[column].center - s.position);
          if (Math.abs(arc) > s.radius * EDGE) return null;
          return { arc, y, width, height, lift: s.lifts[i], focused: s.focused === i };
        }),
        Math.min(window.devicePixelRatio || 1, 2)
      );
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!s.drag?.moved) {
        if (s.target !== null) {
          s.position += (s.target - s.position) * (1 - Math.exp(-dt * 9));
          s.speed = 0;
        } else {
          const cruise = s.playing && !s.hovering && !s.drag ? SPEED : 0;
          s.speed += (cruise - s.speed) * (1 - Math.exp(-dt * 3));
          s.position += s.speed * dt;
        }
      }
      const follow = 1 - Math.exp(-dt * 4);
      s.look.x += (s.look.toX - s.look.x) * follow;
      s.look.y += (s.look.toY - s.look.y) * follow;
      let rising = false;
      s.lifts = s.lifts.map((lift, i) => {
        const to = i === s.hovered || i === s.focused ? 1 : 0;
        if (Math.abs(to - lift) < 0.004) return to;
        rising = true;
        return s.reduceMotion ? to : lift + (to - lift) * (1 - Math.exp(-dt * 11));
      });
      draw();
      const settled =
        !s.drag &&
        !rising &&
        Math.abs(s.look.toX - s.look.x) + Math.abs(s.look.toY - s.look.y) < 0.001 &&
        (s.target !== null
          ? Math.abs(s.target - s.position) < 0.001
          : Math.abs(s.speed) < 0.001 && (!s.playing || s.hovering));
      frame.current = s.onScreen && !settled ? requestAnimationFrame(tick) : 0;
    };

    wake.current = () => {
      if (frame.current || !s.onScreen) return;
      last = performance.now();
      frame.current = requestAnimationFrame(tick);
    };

    const measure = () => {
      const style = getComputedStyle(stage);
      const read = (name: string, fallback: number) =>
        parseFloat(style.getPropertyValue(name)) || fallback;
      s.radius = read("--r", s.radius);
      s.distance = read("--p", s.distance);
      s.cameraY = read("--cam", s.cameraY);
      s.middle = read("--top", s.middle - 0.5) + 0.5;
      s.unit = columnRefs.current[0]?.offsetHeight || s.unit;
      s.width = stage.clientWidth;
      s.height = stage.clientHeight;
      draw();
    };
    measure();

    // Hand each tile to the curved wall as soon as its pictures have arrived.
    let gone = false;
    const links = [...stage.querySelectorAll<HTMLElement>(".cr-wall-column > a")];
    const first = new Set(
      tiles.flatMap(({ column }, i) =>
        Math.abs(wrap(columns[column].center - s.position)) < s.radius * EDGE ? [i] : []
      )
    );
    links.forEach(async (link, i) => {
      if (!wall) return;
      const images = [...link.querySelectorAll("img")];
      await Promise.all([
        document.fonts.ready,
        ...images.map(
          (img) =>
            img.complete ||
            new Promise((done) => {
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
            })
        ),
      ]);
      if (gone || !wall) return;
      const large = tiles[i].height === 1;
      const pixels = Math.min(window.devicePixelRatio || 1, 2) * s.unit * tiles[i].width * 1.35;
      const picture = images.every((img) => img.naturalWidth)
        ? paintTile(link, tiles[i].width / tiles[i].height, Math.round(Math.min(pixels, large ? 1400 : 800)))
        : null;
      if (picture) wall.setImage(i, picture);
      first.delete(i);
      draw();
      if (first.size === 0) setLive(true);
    });

    // Lost the graphics card: go back to the flat tiles.
    const onLost = () => {
      wall = null;
      setLive(false);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    const onMouse = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse" || s.reduceMotion || !s.onScreen) return;
      s.look.toX = (e.clientX / window.innerWidth - 0.5) * 2 * LOOK_X;
      s.look.toY = (0.5 - e.clientY / window.innerHeight) * 2 * LOOK_Y;
      wake.current();
    };
    window.addEventListener("pointermove", onMouse, { passive: true });
    window.addEventListener("resize", measure);

    // Updates can arrive in groups, so only the newest one counts
    const observer = new IntersectionObserver((entries) => {
      s.onScreen = entries[entries.length - 1].isIntersecting;
      wake.current();
    });
    observer.observe(stage);

    const loadRest = () => setLoadAll(true);
    if (document.readyState === "complete") loadRest();
    else window.addEventListener("load", loadRest, { once: true });

    return () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      gone = true;
      wall?.dispose();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onMouse);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", loadRest);
    };
  }, []);

  useEffect(() => {
    const s = state.current;
    s.playing = playing;
    s.reduceMotion = reduceMotion;
    if (reduceMotion) s.look = { x: 0, y: 0, toX: 0, toY: 0 };
    wake.current();
  }, [playing, reduceMotion]);

  const tileHeight = () =>
    columnRefs.current[0]?.offsetHeight || 1;

  const tileIndex = (target: EventTarget) => {
    const link = (target as HTMLElement).closest(".cr-wall-column > a");
    return link
      ? [...stageRef.current!.querySelectorAll(".cr-wall-column > a")].indexOf(link)
      : -1;
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const s = state.current;
    s.ignoreClick = false;
    s.target = null;
    s.drag = { id: e.pointerId, x: e.clientX, from: s.position, moved: false, lastX: e.clientX, lastTime: e.timeStamp };
    wake.current();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    const drag = s.drag;
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved) {
      if (Math.abs(e.clientX - drag.x) < 6) return;
      drag.moved = true;
      drag.x = e.clientX;
      drag.from = s.position;
      s.ignoreClick = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const height = tileHeight();
    s.position = drag.from - (e.clientX - drag.x) / height;
    const dt = (e.timeStamp - drag.lastTime) / 1000;
    if (dt > 0) {
      const speed = -(e.clientX - drag.lastX) / height / dt;
      s.speed = Math.max(-6, Math.min(6, s.speed * 0.6 + speed * 0.4));
      drag.lastX = e.clientX;
      drag.lastTime = e.timeStamp;
    }
  };

  const endDrag = (e: PointerEvent) => {
    const s = state.current;
    if (s.drag?.id !== e.pointerId) return;
    // Held still before letting go: stop here instead of gliding on.
    if (s.drag.moved && e.timeStamp - s.drag.lastTime > 80) s.speed = 0;
    s.drag = null;
    wake.current();
  };

  const onClickCapture = (e: MouseEvent) => {
    if (!state.current.ignoreClick) return;
    state.current.ignoreClick = false;
    e.preventDefault();
    e.stopPropagation();
  };

  const onFocus = useCallback((e: FocusEvent, index: number) => {
    if (!e.target.matches(":focus-visible")) return;
    const s = state.current;
    s.focused = tileIndex(e.target);
    s.target = s.position + wrap(columns[index].center - s.position);
    wake.current();
  }, []);

  return (
    <div>
      <div
        ref={stageRef}
        role="group"
        aria-label="Selected work"
        className="cr-wall"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          state.current.hovering = e.pointerType === "mouse";
        }}
        onPointerLeave={(e) => {
          state.current.hovering = false;
          state.current.hovered = -1;
          endDrag(e);
          wake.current();
        }}
        onPointerOver={(e) => {
          if (e.pointerType !== "mouse") return;
          state.current.hovered = tileIndex(e.target);
          wake.current();
        }}
        onClickCapture={onClickCapture}
        onBlur={() => {
          state.current.target = null;
          state.current.focused = -1;
          wake.current();
        }}
        data-live={live}
      >
        <canvas ref={canvasRef} className="cr-wall-canvas" aria-hidden="true" />
        <ul className="cr-wall-track">
          {columns.map((column, i) => {
            const distance = wrap(column.center - START);
            const large = column.tiles.length === 1;
            return (
              <li
                key={column.tiles[0].title}
                ref={(el) => {
                  columnRefs.current[i] = el;
                }}
                onFocus={(e) => onFocus(e, i)}
                className="cr-wall-column"
                style={{
                  width: `calc(var(--h) * ${column.width.toFixed(4)})`,
                  marginLeft: `calc(var(--h) * ${(-column.width / 2).toFixed(4)})`,
                  gap: `calc(var(--h) * ${GAP})`,
                  transform: place(distance),
                  opacity: Math.abs(distance) > FIRST_RADIUS * EDGE ? 0 : 1,
                }}
              >
                {column.tiles.map((tile) => (
                  <Tile
                    key={tile.title}
                    tile={tile}
                    large={large}
                    eager={loadAll || Math.abs(distance) < 3}
                  />
                ))}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 font-sans text-[13px] text-[#616161]">
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? "Pause the gallery" : "Play the gallery"}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#d9d9dd] bg-white text-[#17171c] transition-colors hover:border-[#17171c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
        <p>
          Client websites and studio concepts.{" "}
          <SoundNavLink
            href="/portfolio#websites"
            className="text-[#17171c] underline underline-offset-4 hover:decoration-[#ff7759] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7759]"
          >
            See live client websites
          </SoundNavLink>
        </p>
      </div>
    </div>
  );
}
