"use client";

import { useState } from "react";
import styles from "./BookingWidget.module.scss";
import {
  BOOKING_BENEFITS,
  BOOKING_HELP,
  BOOKING_MODES,
} from "@/constants/hero";
import HeroIcon from "@/components/screens/Home/sections/Hero/components/HeroIcon/HeroIcon";

export default function BookingWidget() {
  const [activeModeId, setActiveModeId] = useState(BOOKING_MODES[0].id);
  const [statusMessage, setStatusMessage] = useState("");

  const activeMode =
    BOOKING_MODES.find((m) => m.id === activeModeId) || BOOKING_MODES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(
      `Checking ${activeMode.label.toLowerCase()} availability — our reception team will confirm shortly.`
    );
  };

  return (
    <div id="booking" className={styles.wrap}>
      <div className={styles.booking}>
        <div className={styles.tabs} role="tablist" aria-label="Booking type">
          {BOOKING_MODES.map((mode) => {
            const isSelected = mode.id === activeModeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={styles.tab}
                onClick={() => {
                  setActiveModeId(mode.id);
                  setStatusMessage("");
                }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {activeMode.fields.map((field) => (
            <label key={field.id} htmlFor={field.id} className={styles.field}>
              <span className={styles.label}>{field.label}</span>
              <span className={styles.control}>
                <HeroIcon name={field.icon} size={20} />
                {field.type === "date" ? (
                  <input
                    id={field.id}
                    name={field.name}
                    type="date"
                    defaultValue={field.defaultValue}
                  />
                ) : (
                  <select id={field.id} name={field.name}>
                    {field.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}
              </span>
            </label>
          ))}

          <div className={styles.submitWrap}>
            <button type="submit" className={styles.submitBtn}>
              {activeMode.submitLabel}
            </button>
          </div>
        </form>

        {statusMessage && (
          <div className={styles.feedback} role="status">
            {statusMessage}
          </div>
        )}

        <div className={styles.note}>
          <ul className={styles.benefits}>
            {BOOKING_BENEFITS.map((item) => (
              <li key={item}>
                <HeroIcon name="check" size={16} className={styles.checkIcon} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.help}>
            {BOOKING_HELP.prefix}{" "}
            <a href={BOOKING_HELP.href}>{BOOKING_HELP.phone}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
