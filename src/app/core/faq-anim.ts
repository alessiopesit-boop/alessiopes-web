/**
 * Smooth open AND close for every FAQ on the site (`.faq details`).
 * Native <details> closes instantly; here a single delegated listener animates
 * the answer's height (and fades it) both ways. Browser only; with
 * prefers-reduced-motion the native toggle is left alone.
 */
const DURATION = 280;
const EASING = 'cubic-bezier(.2,.7,.2,1)';

export function initFaqAnimation(doc: Document): void {
  const win = doc.defaultView;
  if (!win) return;
  const reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
  const running = new WeakMap<HTMLDetailsElement, Animation>();

  doc.addEventListener('click', (e) => {
    const summary = (e.target as Element | null)?.closest?.('.faq details > summary');
    if (!summary || reduce.matches) return;
    const details = summary.parentElement as HTMLDetailsElement;
    const ans = details.querySelector<HTMLElement>(':scope > .ans');
    if (!ans) return;
    e.preventDefault();

    // Start from where the answer is right now (it may be mid-animation).
    const style = getComputedStyle(ans);
    const from = { height: ans.getBoundingClientRect().height + 'px', paddingBottom: style.paddingBottom, opacity: style.opacity };
    const closing = details.open && !details.classList.contains('closing');
    running.get(details)?.cancel();

    let to: Keyframe;
    if (closing) {
      details.classList.add('closing');
      to = { height: '0px', paddingBottom: '0px', opacity: 0 };
    } else {
      details.classList.remove('closing');
      if (!details.open) {
        details.open = true;
        from.height = '0px';
        from.paddingBottom = '0px';
        from.opacity = '0';
      }
      ans.style.overflow = '';
      const full = getComputedStyle(ans);
      to = { height: ans.offsetHeight + 'px', paddingBottom: full.paddingBottom, opacity: 1 };
    }

    ans.style.overflow = 'hidden';
    const anim = ans.animate([from, to], { duration: DURATION, easing: EASING });
    running.set(details, anim);
    anim.onfinish = () => {
      if (running.get(details) !== anim) return;
      running.delete(details);
      ans.style.overflow = '';
      if (closing) {
        details.open = false;
        details.classList.remove('closing');
      }
    };
  });
}
