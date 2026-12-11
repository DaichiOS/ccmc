"use client";

import { useEffect, useRef } from "react";

/* The move to Epping: a notice that opens once per browser session, and a
   slim bar at the top of every page that opens it again. Remove both (and
   their line in layout.tsx) once the Campsie site is retired.

   Built from the home page's own parts so it reads as the same site: the
   hero's pill badge and highlighted heading word, the teal "Book an
   Appointment" button, the white bordered "Our Services" button, and the
   icon rows and map of the Visit Us section. Colours are the theme tokens in
   globals.css (primary = brand blue, secondary = teal accent). */

/* the first day the Campsie clinic is closed */
const CLOSED_FROM = "Wednesday 16 December 2026";
const EPPING = {
  name: "Epping Medical Practice",
  line1: "G01, 12-14 Bridge Street",
  line2: "Epping NSW 2121",
  phone: { display: "(02) 9717 1888", tel: "+61297171888" },
  website: "https://www.eppingmedicalpractice.com.au/",
  /* the same map and directions links the Epping website uses */
  mapEmbed:
    "https://www.google.com/maps?q=G01%2F12-14%20Bridge%20Street%2C%20Epping%20NSW%202121%2C%20Australia&z=16&output=embed",
  directions:
    "https://www.google.com/maps/search/?api=1&query=Epping%20Medical%20Practice%2C%20G01%2F12-14%20Bridge%20Street%2C%20Epping%20NSW%202121",
};

/* sessionStorage, so a patient sees the notice again on their next visit but
   not on every page of this one */
const SEEN_KEY = "ccmc-moving-notice-seen";

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage blocked: the notice simply opens again on the next page */
  }
}

/* the same outline icons the Visit Us section uses */
const ICONS = {
  pin: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </>
  ),
  phone: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  ),
  calendar: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  ),
  arrow: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />,
};

function Icon({ name, className }: { name: keyof typeof ICONS; className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function InfoRow({
  icon,
  label,
  className = "flex",
  children,
}: {
  icon: keyof typeof ICONS;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${className} items-start gap-4`}>
      <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-primary-light text-primary">
        <Icon name={icon} className="w-6 h-6" />
      </div>
      <div>
        <p className="font-semibold text-gray-900 mb-1">{label}</p>
        {children}
      </div>
    </div>
  );
}

export default function MovingNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  /* focus the heading rather than the first button, so a screen reader starts
     at the message and no focus ring lands on the close button */
  const open = () => {
    dialogRef.current?.showModal();
    headingRef.current?.focus();
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    if (!dialogRef.current?.open && !alreadySeen()) open();
  }, []);

  return (
    <>
      <div className="bg-primary-light border-b border-primary/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm md:text-base">
          <span className="inline-flex items-center gap-2 text-gray-700">
            <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true"></span>
            <span>
              <strong className="font-bold text-primary">We&apos;re moving to Epping.</strong> The Campsie clinic is
              closed from {CLOSED_FROM}.
            </span>
          </span>
          <button
            type="button"
            onClick={open}
            className="group inline-flex items-center gap-1.5 font-bold text-secondary hover:text-secondary-hover cursor-pointer"
          >
            See the New Address
            <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="moving-title"
        onClose={markSeen}
        onClick={(e) => {
          /* a click on the dimmed backdrop lands on the dialog element itself */
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-gray-900/70"
      >
        <div className="relative p-6 sm:p-8 md:p-10">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 w-10 h-10 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5 bg-primary-light">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <span className="text-sm font-semibold text-gray-700">We&apos;re Moving</span>
          </div>

          <h2
            id="moving-title"
            ref={headingRef}
            tabIndex={-1}
            className="pr-10 text-3xl md:text-5xl font-extrabold leading-tight text-gray-900 outline-none"
          >
            Our New Home Is in{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Epping</span>
              <span
                className="absolute bottom-1 md:bottom-2 left-0 w-full h-3 md:h-4 opacity-40 bg-primary"
                aria-hidden="true"
              ></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            The Campsie clinic is closed from <strong className="text-gray-900">{CLOSED_FROM}</strong>. From then, you
            can see us at {EPPING.name}.
          </p>

          {/* phones get the buttons before the map, so they show without much
              scrolling; wider screens put the map beside the details */}
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div className="order-1 space-y-6">
              <InfoRow icon="pin" label="New Address">
                <p className="text-gray-600">
                  {EPPING.name}
                  <br />
                  {EPPING.line1}
                  <br />
                  {EPPING.line2}
                </p>
              </InfoRow>
              <InfoRow icon="phone" label="Phone">
                <a
                  href={`tel:${EPPING.phone.tel}`}
                  className="text-lg font-medium text-primary hover:opacity-80 transition-opacity"
                >
                  {EPPING.phone.display}
                </a>
              </InfoRow>
              {/* repeats the sentence above; kept beside the map on wide screens only */}
              <InfoRow icon="calendar" label="Campsie Clinic" className="hidden md:flex">
                <p className="text-gray-600">Closed from {CLOSED_FROM}</p>
              </InfoRow>
            </div>

            <div className="order-3 md:order-2 bg-gray-100 rounded-lg overflow-hidden min-h-52 md:min-h-64">
              <iframe
                src={EPPING.mapEmbed}
                title={`Map showing ${EPPING.name}, ${EPPING.line1}, ${EPPING.line2}`}
                className="block w-full h-full min-h-52 md:min-h-64 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="order-2 md:order-3 md:col-span-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
              <a
                href={EPPING.website}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 text-base sm:text-lg font-bold text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-secondary hover:bg-secondary-hover"
              >
                Visit the Epping Website
                <Icon name="arrow" className="w-5 h-5" />
              </a>
              <a
                href={EPPING.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 text-base sm:text-lg font-bold text-gray-900 bg-white border-2 border-primary rounded-xl hover:bg-gray-50 transition-all duration-300"
              >
                <Icon name="pin" className="w-5 h-5 text-primary" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center justify-center px-4 py-4 text-base font-semibold text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Stay on This Site
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
