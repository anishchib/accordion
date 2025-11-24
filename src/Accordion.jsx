import React, { useState, useRef, useLayoutEffect } from "react";

export const Accordion = ({ accordionItems }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const handleOnClick = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <AccordionItem
      accordionItems={accordionItems}
      openIndex={openIndex}
      handleOnClick={handleOnClick}
    />
  );
};

const AccordionItem = ({ accordionItems, openIndex, handleOnClick }) => {
  // store a ref array for each accordion content element
  const contentSpaces = useRef([]);

  // Access refs in layout effect (safe) to set maxHeight for transitions
  useLayoutEffect(() => {
    contentSpaces.current.forEach((el, idx) => {
      if (!el) return;
      if (openIndex === idx) {
        el.style.maxHeight = `${el.scrollHeight}px`;
      } else {
        el.style.maxHeight = "0px";
      }
    });
  }, [openIndex, accordionItems]);

  return (
    <div className="accordion-item">
      {accordionItems.map((item, idx) => (
        <div className="accordion-section" key={idx}>
          <button
            type="button"
            className="accordion-header"
            onClick={() => handleOnClick(idx)}
          >
            {item.title}
            <span
              className={`accordion-icon ${openIndex === idx ? "open" : ""}`}
            >
              &#9660;
            </span>
          </button>
          <div
            ref={(el) => (contentSpaces.current[idx] = el)}
            className="accordion-content"
          >
            <div className="accordion-body">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
