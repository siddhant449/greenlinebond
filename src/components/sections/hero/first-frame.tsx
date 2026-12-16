/**
 * The stage's first frame as a picture (public/media/seam/first-*.avif, rendered from the scene itself
 * by scripts/seam/render-first-frame.mjs), shown from the first paint while three.js and its textures
 * load. The canvas then fades in over it, already lit, so the hero is never an empty ground.
 *
 * It must sit exactly where the live camera will draw the same things. The opening camera never moves,
 * only its framing does, so the live frame is the picture scaled and shifted: this script does the sum
 * that scene.ts does in resize() and frame(0). Change one, change the other, and render the pictures
 * again. It runs straight after the hero's markup (before the first paint) and again on resize until the
 * stage is ready ("glb-stage", HeroStage).
 *
 * The two framings, each with 1.3 times the view for margin: tall (phones and other stacked stages),
 * 1300 x 1950, the lens's axis at 650, 967.6, 161.29 px per world unit at the look point; wide,
 * 2600 x 1300, the axis at 1700, 680, 3345.6 px per unit of tangent.
 */
const script = `(function(){var d=document,r=d.documentElement,t=d.querySelector("[data-hero-track]"),m=t&&t.querySelector("[data-media]");if(!m||r.dataset.seam!=="live")return;
function place(){var w=m.clientWidth,h=m.clientHeight,x,y,k,a=w/h,M=Math;if(!w||!h)return;
if(matchMedia("(max-aspect-ratio: 1/1), (max-width: 767px) and (min-height: 501px)").matches){
var c=m.getBoundingClientRect(),b=function(e,s){e=t.querySelector(e);return e?e.getBoundingClientRect()[s]-c.top:-1},q=b("h1","bottom"),f=b("[data-campaign]","top");
q=q>0&&q<h?q-.035*h:.06*h;f=f>h/2&&f<h?f-M.min(56,M.max(22,.045*h)):.92*h;
var u=M.max(3.8365/a,h*3.72/M.max(1,f-q)),o=2+u*(q+.35*(f-q-3.72*h/u))/h;k=h/u/161.29;x=w/2-650*k;y=h*o/u-967.6*k}
else{var g=M.min(1,M.max(0,(1.6-a)/.4));k=h/(2*M.tan(17*(1+.55*g)*M.PI/360))/3345.6;x=w*(.7+.1*g)-1700*k;y=h*.53-680*k}
r.style.setProperty("--ff-x",x.toFixed(1)+"px");r.style.setProperty("--ff-y",y.toFixed(1)+"px");r.style.setProperty("--ff-k",k.toFixed(4))}
place();addEventListener("resize",place);addEventListener("glb-stage",function(){removeEventListener("resize",place)},{once:true})})();`;

const TALL = "(max-aspect-ratio: 1/1), (max-width: 767px) and (min-height: 501px)";
const WIDE = "(min-aspect-ratio: 1001/1000) and (min-width: 768px), (min-aspect-ratio: 1001/1000) and (max-height: 500px)";

/** Only the picture this screen and theme will show is fetched (a hand-set theme costs one extra). */
const pictures = [
  { shape: TALL, scheme: "dark", href: "/media/seam/first-tall-dark.avif" },
  { shape: TALL, scheme: "light", href: "/media/seam/first-tall-light.avif" },
  { shape: WIDE, scheme: "dark", href: "/media/seam/first-wide-dark.avif" },
  { shape: WIDE, scheme: "light", href: "/media/seam/first-wide-light.avif" },
];
const and = (shape: string, rest: string) => shape.split(", ").map((q) => `${q} and ${rest}`).join(", ");

export function FirstFramePreload() {
  return pictures.map((p) => (
    <link
      key={p.href}
      rel="preload"
      as="image"
      type="image/avif"
      href={p.href}
      media={and(p.shape, `(prefers-color-scheme: ${p.scheme}) and (prefers-reduced-motion: no-preference)`)}
      fetchPriority="high"
    />
  ));
}

export function FirstFrameScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
