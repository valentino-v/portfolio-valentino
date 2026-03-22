"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./TextType.module.css";

type TextTypeProps = {
  text?: string[];
  texts?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorBlinkDuration?: number;
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
  loop?: boolean;
  className?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min: number, max: number) {
  const safeMin = Math.min(min, max);
  const safeMax = Math.max(min, max);
  return Math.floor(Math.random() * (safeMax - safeMin + 1)) + safeMin;
}

export default function TextType({
  text,
  texts,
  typingSpeed = 75,
  deletingSpeed = 50,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = "_",
  cursorBlinkDuration = 0.5,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  loop = false,
  className,
}: TextTypeProps) {
  const items = useMemo(() => {
    const source = texts?.length ? texts : text?.length ? text : [];
    return source.filter((item) => item.trim().length > 0);
  }, [text, texts]);

  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const longestText = useMemo(
    () => items.reduce((longest, item) => (item.length > longest.length ? item : longest), ""),
    [items]
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!items.length) return;
    if (reducedMotion) {
      setIndex(0);
      setCharIndex(items[0].length);
      setIsDeleting(false);
      return;
    }

    const current = items[index] ?? "";

    if (!loop && index === items.length - 1 && !isDeleting && charIndex === current.length) {
      return;
    }

    let delay = isDeleting ? deletingSpeed : typingSpeed;
    if (variableSpeedEnabled && !isDeleting) {
      delay = randomBetween(variableSpeedMin, variableSpeedMax);
    }

    if (!isDeleting && charIndex === current.length) {
      delay = pauseDuration;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex((prev) => prev + 1);
          return;
        }

        if (items.length === 1 && !loop) {
          return;
        }

        setIsDeleting(true);
        return;
      }

      if (charIndex > 0) {
        setCharIndex((prev) => prev - 1);
        return;
      }

      setIsDeleting(false);
      setIndex((prev) => {
        if (!loop && prev >= items.length - 1) return prev;
        return (prev + 1) % items.length;
      });
    }, clamp(delay, 10, 5000));

    return () => window.clearTimeout(timer);
  }, [
    charIndex,
    deletingSpeed,
    index,
    isDeleting,
    items,
    loop,
    pauseDuration,
    reducedMotion,
    typingSpeed,
    variableSpeedEnabled,
    variableSpeedMax,
    variableSpeedMin,
  ]);

  if (!items.length) return null;

  const current = items[index] ?? "";
  const visibleText = reducedMotion ? current : current.slice(0, charIndex);
  const reserveCursor = showCursor && !reducedMotion;

  return (
    <span className={`${styles.wrapper} ${className ?? ""}`.trim()}>
      <span aria-hidden="true" className={styles.measure}>
        {longestText}
        {reserveCursor ? cursorCharacter : ""}
      </span>
      <span aria-hidden="true" className={styles.typed}>
        {visibleText}
        {showCursor && !reducedMotion ? (
          <span
            className={styles.cursor}
            style={{ animationDuration: `${cursorBlinkDuration}s` }}
          >
            {cursorCharacter}
          </span>
        ) : null}
      </span>
      <span className="sr-only">{items.join(" ")}</span>
    </span>
  );
}
