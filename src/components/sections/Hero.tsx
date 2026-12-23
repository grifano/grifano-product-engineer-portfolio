import Image from "next/image";
import portrait from "@/assets/serhii-orlenko.png";
import globe from "@/assets/wireframe-globe.svg";
import globeMobile from "@/assets/wireframe-globe-mobile.svg";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { MenuIcon } from "@/components/MenuIcon";
import { RoleLine } from "@/components/RoleLine";

/** Set to the PDF path (e.g. "/serhii-orlenko-cv.pdf") once the CV is ready. */
const CV_HREF: string | undefined = undefined;

const container = "mx-auto flex w-full max-w-page";
const handle = "absolute size-2 border border-frame bg-ink";

export function Hero() {
  return (
    <div className="blueprint-grid flex min-h-svh flex-col overflow-hidden">
      <header className="relative border-b border-line px-gutter py-3 md:py-6">
        <div className={`${container} items-center justify-between`}>
          <span className="font-mono text-button md:w-3/8">serhii.orlenko</span>
          <Chip dot className="hidden md:block">
            Now building: TachoBook
          </Chip>
          {/* The fullscreen menu has no design yet, so the button is inactive. */}
          <div className="-mr-4 md:ml-auto">
            <Button
              variant="quiet"
              disabled
              disabledReason="The menu is not ready yet."
              hideReason
              className="font-mono uppercase"
            >
              Menu
              <MenuIcon />
            </Button>
          </div>
        </div>
        <span
          className="top-full hidden crosshair-1 md:block"
          aria-hidden="true"
        />
        <span
          className="top-full hidden crosshair-8 md:block"
          aria-hidden="true"
        />
      </header>

      <main className="flex flex-1 items-center px-gutter py-6 md:py-8">
        <div
          className={`${container} flex-col gap-4 md:flex-row md:justify-between md:gap-8`}
        >
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex flex-col gap-3">
              <Chip dot className="md:hidden">
                Building TachoBook
              </Chip>
              <RoleLine />
            </div>
            <h1 className="max-w-headline text-display">
              I help product teams test ideas with{" "}
              <em className="text-accent not-italic">real users</em> before
              months of building.
            </h1>
            <p className="max-w-reading text-lead text-ink-muted">
              I design mobile and web apps and use AI to turn them into working
              prototypes fast.
            </p>
            <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-start">
              <Button href="#work" size="lg">
                View work <span aria-hidden="true">→</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href={CV_HREF ?? "#"}
                download={CV_HREF ? true : undefined}
                disabled={!CV_HREF}
                disabledReason="CV is being updated."
                className="w-full md:w-auto"
              >
                Download CV <span aria-hidden="true">↓</span>
              </Button>
            </div>
          </div>

          {/* Photo in a Figma-like selection */}
          <figure className="relative -order-1 -mr-2 w-portrait shrink-0 self-end md:order-1 md:mt-8 md:mr-6 md:self-start">
            <div className="relative border border-frame p-2">
              <Image
                className="aspect-portrait rounded-control bg-line object-cover"
                src={portrait}
                alt="Serhii Orlenko in a blue bandana and glasses"
                sizes="(max-width: 767px) 176px, 384px"
                preload
              />
              <span className={`${handle} -top-1 -left-1`} />
              <span className={`${handle} -top-1 -right-1`} />
              <span className={`${handle} -bottom-1 -left-1`} />
              <span className={`${handle} -right-1 -bottom-1`} />
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={globeMobile.src}
                  width={85}
                  height={85}
                />
                <img
                  className="pointer-events-none absolute top-2/3 -left-1/3 w-globe rotate-18 animate-globe motion-reduce:animate-none"
                  src={globe.src}
                  alt=""
                  width={198}
                  height={198}
                />
              </picture>
            </div>
            <figcaption className="relative mt-2 w-fit rounded-control bg-accent-fill px-2 font-mono text-label whitespace-nowrap text-ink">
              Serhii Orlenko
              <span className="hidden xl:inline"> · Product Design Engineer</span>
            </figcaption>
            <p
              className="absolute top-full -right-6 mt-2 hidden font-mono text-label whitespace-nowrap text-ink-muted md:block"
              aria-hidden="true"
            >
              rot: 18°
              <br />
              x: 0.618
            </p>
          </figure>
        </div>
      </main>

      <div className="relative hidden border-t border-line px-gutter py-8 font-mono text-label whitespace-pre text-ink-muted uppercase md:block">
        <div className={container}>
          <span className="w-3/11">{"01  Mobile + web"}</span>
          <span className="w-3/11">{"02  Figma → prototype"}</span>
          <span>{"03  Tested with real users"}</span>
          <span className="ml-auto" aria-hidden="true">
            Scroll ↓
          </span>
        </div>
        <span className="top-0 crosshair-1" aria-hidden="true" />
        <span className="top-0 crosshair-11" aria-hidden="true" />
      </div>
    </div>
  );
}
