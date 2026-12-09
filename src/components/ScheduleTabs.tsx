"use client";

import { useRef, useState } from "react";
import { SKYVEX_DATA } from "@/data/event";

type TabId = "arrival" | "build" | "pitch";

const SCHEDULE_TABS: { id: TabId; label: string; copy: string }[] = [
  { id: "arrival", label: "Arrival", copy: SKYVEX_DATA.schedule.arrival },
  { id: "build", label: "Build day", copy: SKYVEX_DATA.schedule.build },
  { id: "pitch", label: "Demo & pitch day", copy: SKYVEX_DATA.schedule.pitch },
];

export function ScheduleTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("build");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SCHEDULE_TABS.length) % SCHEDULE_TABS.length;
    } else if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % SCHEDULE_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SCHEDULE_TABS.length - 1;
    }
    setActiveTab(SCHEDULE_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="schedule-panel">
      <div
        className="schedule-tabs"
        role="tablist"
        aria-label="On-campus schedule"
      >
        {SCHEDULE_TABS.map((tab, index) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${tab.id}`}
              className="schedule-tab-btn"
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              data-tab={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {SCHEDULE_TABS.map((tab) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          className="schedule-tab-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={activeTab !== tab.id}
        >
          <h3>{tab.label}</h3>
          <p id={`${tab.id}-copy`}>{tab.copy}</p>
          <div className="milestone-divider" aria-hidden="true" />
          <p className="schedule-ref-label">ORGANIZER REFERENCE VALUES</p>
          <p className="schedule-ref-values">
            Public deployment · 6:00 AM &nbsp;&nbsp; / &nbsp;&nbsp; Code freeze
            · 10:30 AM
          </p>
          <p className="schedule-ref-note">
            Final day; exact revised times await confirmation.
          </p>
        </div>
      ))}
    </div>
  );
}
