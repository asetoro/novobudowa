p='src/components/ScrollAnimations.tsx'
s=open(p,encoding='utf-8').read()
old = """      const onTestimonialRequest = (event: Event) => {
        const index = (event as CustomEvent<number>).detail;
        if (typeof index !== "number") return;

        const trigger = ScrollTrigger.getAll().find(
          (item) => item.vars.id === "nb-testimonials",
        );
        if (!trigger) return;

        const ratio =
          cards.length > 1 ? index / (cards.length - 1) : 0;
        const target = trigger.start + ratio * (trigger.end - trigger.start);

        if (window.__nbLenis) {
          window.__nbLenis.scrollTo(target, { duration: 1.25 });
        } else {
          window.scrollTo({ top: target, behavior: "smooth" });
        }
      };"""
new = """      const onTestimonialRequest = (event: Event) => {
        const index = (event as CustomEvent<number>).detail;
        if (typeof index !== "number") return;

        const trigger = ScrollTrigger.getAll().find(
          (item) => item.vars?.id === "nb-testimonials",
        );

        // Fall back to plain geometry when the trigger is not registered yet
        // (mobile, refresh races) so the arrows always move somewhere.
        let start = 0;
        let end = 0;
        if (trigger) {
          start = trigger.start;
          end = trigger.end;
        } else {
          const pin = $(".testimonials-pin");
          if (!pin) return;
          const top = pin.getBoundingClientRect().top + window.scrollY;
          start = Math.max(0, top - window.innerHeight * 0.18);
          end = top + pin.offsetHeight - window.innerHeight;
        }
        if (end <= start) return;

        // progress -> index is floor(progress * cards), so aim at the middle
        // of the requested card's slice.
        const ratio = (index + 0.5) / cards.length;
        const target = start + ratio * (end - start);

        if (window.__nbLenis) {
          window.__nbLenis.scrollTo(target, { duration: 1.1 });
        } else {
          window.scrollTo({ top: target, behavior: "smooth" });
        }
      };"""
if old not in s:
    print('NOT FOUND')
else:
    open(p,'w',encoding='utf-8').write(s.replace(old,new)); print('ok')
