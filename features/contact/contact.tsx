import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';
import { ContactBattle } from '@/features/contact/contact-battle';

export function Contact() {
  return (
    <section id="contact" data-section="contact" className="mx-auto w-full max-w-4xl px-5 sm:px-6 scroll-mt-28">
      <SectionHeader
        index="08"
        kicker="Final boss"
        title="Want to work together?"
        subtitle="If you're hiring, want to collaborate or just want to say hi, every move below reaches me. Pick your attack."
      />
      <Reveal className="mt-10">
        <ContactBattle />
      </Reveal>
      <p className="mt-10 text-center font-pixel text-[10px] uppercase tracking-widest text-muted-foreground">
        Thanks for playing
        {/* The cheat code needs a keyboard, so phones only get the thanks. */}
        <span className="pointer-coarse:hidden">
          {' '}
          · <span className="whitespace-nowrap">Try ↑ ↑ ↓ ↓ ← → ← → B A</span>
        </span>
      </p>
    </section>
  );
}
