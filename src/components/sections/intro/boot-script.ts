/**
 * Pre-hydration decisions for the theme, the intro and the hero stage, run as an inline script in
 * <head> (src/app/layout.tsx), before there is a body to paint. Deciding here, not in render, keeps the
 * server HTML identical for everyone (no hydration mismatch): only attributes on <html> change, and
 * <html> carries suppressHydrationWarning.
 *
 * html[data-theme]      the saved choice, or the system's. next-themes decides the same way, but from a
 *                       script in <body>: the browser could paint the light ground once before it ran.
 *                       The key is Providers' storageKey.
 * html.intro            first visit of the session on "/", no hash, no reduced motion, not a phone (there
 *                       the hero comes first): the intro plays (pure CSS, see intro.module.css; it ends
 *                       itself at 1.1 s even if JS is slow).
 *                       Any key, click, wheel, touch or scroll skips it from the very first frame, before
 *                       hydration: html.intro-skip + intro-open, and a "glb-intro" event for the hero.
 * html[data-seam]       how the hero stage is drawn (direction 4.1 and 5):
 *   "live"   the WebGL stage (WebGL2, no saveData, phones with deviceMemory >= 4 where reported)
 *   "loop"   weak phone on 4G: the 5 s silent loop
 *   "still"  reduced motion, saveData, no WebGL2, or anything else: the AVIF still of the set state
 * The client can still downgrade "live" (phone warm-up frame rate, or the stage's onError).
 */
export const bootScript = `(function(){var d=document.documentElement,m=function(q){return matchMedia(q).matches},t;try{t=localStorage.getItem("greenline-theme")}catch(e){}if(t!=="light"&&t!=="dark")t=m("(prefers-color-scheme: dark)")?"dark":"light";d.setAttribute("data-theme",t);d.style.colorScheme=t;try{var rm=m("(prefers-reduced-motion: reduce)"),c=navigator.connection||{},sd=!!c.saveData,ph=m("(max-width: 767px)"),dm=navigator.deviceMemory,weak=!window.WebGL2RenderingContext||(ph&&dm!==undefined&&dm<4);d.setAttribute("data-seam",rm||sd?"still":weak?(ph&&c.effectiveType==="4g"?"loop":"still"):"live");if(location.pathname==="/"){if(!location.hash&&!rm&&!ph&&!sessionStorage.getItem("glb-intro")){d.classList.add("intro");var ev=["keydown","pointerdown","wheel","touchstart","scroll"],sk=function(){ev.forEach(function(e){removeEventListener(e,sk,true)});if(d.classList.contains("intro-done"))return;d.classList.add("intro-skip","intro-open");dispatchEvent(new Event("glb-intro"))};ev.forEach(function(e){addEventListener(e,sk,{capture:true,passive:true})})}sessionStorage.setItem("glb-intro","1")}}catch(e){}})();`;
