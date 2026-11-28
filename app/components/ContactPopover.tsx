"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EMAIL, LINKS } from "../portfolio";

const CONTACTS = [
  {
    name: "Email",
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: "email",
  },
  {
    name: "GitHub",
    detail: "lal-akshat",
    href: LINKS.github,
    icon: "github",
    external: true,
  },
  {
    name: "LinkedIn",
    detail: "lal-akshat",
    href: LINKS.linkedin,
    icon: "linkedin",
    external: true,
  },
] as const;

function ContactIcon({
  name,
}: {
  name: (typeof CONTACTS)[number]["icon"];
}) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-3.96 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function ContactPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState<{
    left: number;
    top: number;
  } | null>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function positionPopover() {
      const trigger = triggerRef.current;
      if (!trigger) {
        return;
      }

      const triggerRect = trigger.getBoundingClientRect();
      const panelWidth = Math.min(540, window.innerWidth - 32);
      const left = Math.max(
        16,
        Math.min(
          triggerRect.left + triggerRect.width / 2 - panelWidth / 2,
          window.innerWidth - panelWidth - 16,
        ),
      );
      const panelHeight = popoverRef.current?.offsetHeight ?? 0;
      const belowTop = triggerRect.bottom + 24;
      const top =
        belowTop + panelHeight <= window.innerHeight - 16
          ? belowTop
          : Math.max(16, triggerRect.top - panelHeight - 16);

      setPopoverPosition((current) =>
        current?.left === left && current.top === top
          ? current
          : { left, top },
      );
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target) &&
        !popoverRef.current?.contains(event.target)
      ) {
        setPopoverPosition(null);
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPopoverPosition(null);
        setIsOpen(false);
      }
    }

    const positionFrame = window.requestAnimationFrame(positionPopover);
    window.addEventListener("resize", positionPopover);
    window.addEventListener("scroll", positionPopover, true);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(positionFrame);
      window.removeEventListener("resize", positionPopover);
      window.removeEventListener("scroll", positionPopover, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <span
      className={`contact-nav-item${isOpen ? " is-open" : ""}`}
      ref={containerRef}
    >
      <button
        ref={triggerRef}
        type="button"
        className="contact-popover-trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "contact-popover" : undefined}
        onClick={() => {
          setPopoverPosition(null);
          setIsOpen((open) => !open);
        }}
      >
        Contact
      </button>
      <span className="contact-reply-note">
        (i actually reply)
        <svg
          className="note-arrow note-arrow-contact"
          viewBox="0 0 56 48"
          fill="none"
          aria-hidden="true"
        >
          <path d="M 54 2 C 60 11, 57 22, 49 30 C 41 39, 33 43, 25 43 M 31 37 Q 28 41 25 43 Q 30 43 34 40" />
        </svg>
      </span>

      {isOpen &&
        createPortal(
          <div
            ref={popoverRef}
            className="contact-popover"
            id="contact-popover"
            role="dialog"
            aria-labelledby="contact-popover-title"
            style={{
              left: popoverPosition?.left ?? 0,
              top: popoverPosition?.top ?? 0,
              visibility: popoverPosition ? "visible" : "hidden",
            }}
          >
            <p className="contact-popover-eyebrow">Connect</p>
            <h2 className="contact-popover-title" id="contact-popover-title">
              let&apos;s be friends
            </h2>

            <div className="contact-popover-links">
              {CONTACTS.map((contact) => (
                <a
                  className="contact-popover-link"
                  href={contact.href}
                  key={contact.name}
                  onClick={() => {
                    setPopoverPosition(null);
                    setIsOpen(false);
                  }}
                  rel={"external" in contact ? "noopener noreferrer" : undefined}
                  target={"external" in contact ? "_blank" : undefined}
                >
                  <span className="contact-popover-icon">
                    <ContactIcon name={contact.icon} />
                  </span>
                  <span className="contact-popover-copy">
                    <strong>{contact.name}</strong>
                    <span>{contact.detail}</span>
                  </span>
                  <svg
                    className="contact-popover-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </span>
  );
}
