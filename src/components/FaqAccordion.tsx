"use client";

import { useState } from "react";
import { SKYVEX_DATA } from "@/data/event";

export function FaqAccordion() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({
    0: true,
  });

  function toggleItem(index: number) {
    setOpenItems((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  return (
    <div id="faq-list" className="faq-list">
      {SKYVEX_DATA.faqs.map(([question, answer], index) => {
        const isOpen = Boolean(openItems[index]);
        return (
          <article key={question} className="faq-item">
            <h3>
              <button
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => toggleItem(index)}
              >
                {question}
              </button>
            </h3>
            <div
              className="faq-answer"
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              hidden={!isOpen}
            >
              <p>{answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
