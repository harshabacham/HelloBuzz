import { Mail, ShieldCheck } from 'lucide-react';
import { MotionCardEntrance, SectionHeaderReveal } from './ui/MotionPrimitives';

export function SafetyAndAccountSection() {
  return (
    <section
      id="safety"
      className="bg-white text-[#111110] py-16 sm:py-22 border-b border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <SectionHeaderReveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#111110] mb-3">
              <span className="w-5 h-5 rounded-md bg-[#E3FF42] text-[#111110] flex items-center justify-center">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>Safety &amp; Account Control</span>
            </div>

            <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.08] text-[#111110] text-[clamp(1.85rem,3.6vw,3rem)] mb-4">
              Real-world trust and clean account exit.
            </h2>

            <p className="text-base leading-[1.6] text-[#4A4B44] mb-6">
              HELLO Buzz Technologies Pvt. Ltd. maintains strict community safety standards and
              transparent data removal paths across{' '}
              <span className="font-mono text-xs sm:text-sm text-[#111110]">com.hellobuzz.in</span>
              .
            </p>

            <a
              href="mailto:childsafety@hellobuzz.in?subject=Account%20deletion%20request"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 text-sm font-bold text-[#111110] bg-[#E3FF42] hover:bg-[#111110] hover:text-[#E3FF42] border border-[#111110]/15 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>childsafety@hellobuzz.in</span>
            </a>
          </SectionHeaderReveal>

          <MotionCardEntrance
            direction="right"
            delay={0.08}
            className="lg:col-span-7 bg-[#F6F9E6] border border-[#111110]/10 rounded-3xl p-6 sm:p-8 divide-y divide-black/[0.08]"
          >
            <div className="pb-6">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#E3FF42] text-[#111110] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums border border-[#111110]/15">
                  01
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#111110]">
                  In-App Account Deactivation
                </h3>
              </div>
              <div className="pl-10 space-y-2 text-sm sm:text-base text-[#4A4B44]">
                <p>
                  Deactivated accounts are immediately hidden from neighborhood circles and
                  scheduled for profile, photo, and personal data removal.
                </p>
                <p className="text-[#111110]">
                  Go to{' '}
                  <strong className="font-semibold">
                    Profile → Settings → Account → Deactivate account
                  </strong>{' '}
                  in the HELLO app. A 30-day recovery window applies before permanent deletion.
                </p>
              </div>
            </div>

            <div className="py-6">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#E3FF42] text-[#111110] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums border border-[#111110]/15">
                  02
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#111110]">
                  Email Deletion Request
                </h3>
              </div>
              <div className="pl-10 space-y-2 text-sm sm:text-base text-[#4A4B44]">
                <p>
                  Send an email from your registered address to{' '}
                  <a
                    href="mailto:childsafety@hellobuzz.in?subject=Account%20deletion%20request"
                    className="font-medium text-[#111110] underline decoration-[#E3FF42] decoration-2 underline-offset-4 hover:decoration-[#111110]"
                  >
                    childsafety@hellobuzz.in
                  </a>{' '}
                  with subject{' '}
                  <span className="font-medium text-[#111110]">“Account deletion request”</span>,
                  including your display name and city.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#E3FF42] text-[#111110] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums border border-[#111110]/15">
                  03
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#111110]">
                  Child Safety &amp; Public Venue Standards
                </h3>
              </div>
              <div className="pl-10 space-y-2 text-sm sm:text-base text-[#4A4B44]">
                <p>
                  HELLO is built for adult community gatherings in verifiable public spaces and
                  enforces zero-tolerance Child Sexual Abuse and Exploitation (CSAE) prevention
                  standards.
                </p>
                <p className="text-[#111110]">
                  Every circle, venue, and profile supports one-tap reporting with review via{' '}
                  <a
                    href="mailto:childsafety@hellobuzz.in"
                    className="underline decoration-[#E3FF42] decoration-2 underline-offset-4 hover:decoration-[#111110]"
                  >
                    childsafety@hellobuzz.in
                  </a>
                  .
                </p>
              </div>
            </div>
          </MotionCardEntrance>
        </div>
      </div>
    </section>
  );
}
