"use client";

import { useId, useState } from "react";

import { Check, MapPin } from "@/components/icons";
import { field } from "@/components/styles";
import { citiesLoaded, loadCities, resolveCity, searchCities } from "@/lib/us-cities";

const NOT_LISTED = "__not_listed__";

// The waitlist's City field: type-ahead over a built-in list of US cities
// (nicknames like "nyc" and "philly" work), saved as "City, ST". "My city
// isn't listed" switches to plain text for anywhere the list doesn't cover.
export function CityField({
  defaultCity,
  defaultTyped,
  error,
  errorId,
}: {
  defaultCity?: string;
  defaultTyped?: string;
  error?: string;
  errorId: string;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const [text, setText] = useState(defaultTyped || defaultCity || "");
  const [chosen, setChosen] = useState(defaultCity ?? "");
  const [freeText, setFreeText] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [, setLoaded] = useState(citiesLoaded());

  const results = freeText ? [] : searchCities(text);
  const options = text.trim() ? [...results, NOT_LISTED] : [];
  const showList = open && !freeText && options.length > 0;

  // What gets saved: the picked city; else a typed entry that clearly means
  // one city ("denver", "nyc"); else, in free-text mode, whatever was typed.
  const saved = freeText ? text.trim() : chosen || resolveCity(text) || "";

  function ensureLoaded() {
    if (!citiesLoaded()) loadCities().then(() => setLoaded(true));
  }

  function pick(option: string) {
    if (option === NOT_LISTED) {
      setFreeText(true);
      setChosen("");
    } else {
      setText(option);
      setChosen(option);
    }
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showList) {
      if (e.key === "ArrowDown" && !freeText && options.length) {
        e.preventDefault();
        setOpen(true);
        setActive(0);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + options.length) % options.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(options[Math.min(active, options.length - 1)]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  }

  const describedBy = [freeText ? `${id}-hint` : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className="relative">
      <input
        id="city"
        type="text"
        role={freeText ? undefined : "combobox"}
        aria-autocomplete={freeText ? undefined : "list"}
        aria-expanded={freeText ? undefined : showList}
        aria-controls={freeText ? undefined : listId}
        aria-activedescendant={showList ? `${id}-opt-${active}` : undefined}
        autoComplete="off"
        spellCheck={false}
        placeholder={freeText ? "City, state" : "e.g. Brooklyn, NY"}
        value={text}
        onFocus={() => {
          ensureLoaded();
          if (!chosen) setOpen(true);
        }}
        onChange={(e) => {
          setText(e.target.value);
          setChosen("");
          setOpen(true);
          setActive(0);
        }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        className={field}
        required
      />
      <input type="hidden" name="city" value={saved} />
      <input type="hidden" name="city_typed" value={text.trim()} />

      {freeText && (
        <p id={`${id}-hint`} className="mt-2 text-small text-navy-muted">
          Type your city and state.{" "}
          <button
            type="button"
            onClick={() => {
              setFreeText(false);
              setOpen(true);
              document.getElementById("city")?.focus();
            }}
            className="font-semibold text-navy underline underline-offset-2"
          >
            Back to suggestions
          </button>
        </p>
      )}

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Cities"
          className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-72 overflow-auto rounded-md border border-line bg-paper py-1.5 shadow-[0_12px_30px_rgb(18_54_79/0.14)]"
        >
          {results.length === 0 && citiesLoaded() && (
            <li className="px-4 py-2 text-small text-navy-muted" aria-hidden>
              No matching cities
            </li>
          )}
          {options.map((o, i) => {
            const notListed = o === NOT_LISTED;
            return (
              <li
                key={o}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === active}
                // Keep focus in the input so the list doesn't close first.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(o)}
                onMouseMove={() => setActive(i)}
                className={`flex cursor-pointer items-center gap-2.5 px-4 py-2.5 text-body ${
                  i === active ? "bg-sky-soft" : ""
                } ${notListed ? "mt-1 border-t border-line text-small font-semibold" : ""}`}
              >
                {notListed ? (
                  "My city isn\u2019t listed"
                ) : (
                  <>
                    <MapPin aria-hidden className="size-4 shrink-0 text-navy-muted" />
                    {o}
                    {o === chosen && <Check aria-hidden className="ml-auto size-4" />}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
