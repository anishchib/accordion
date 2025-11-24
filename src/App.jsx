import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Accordion } from "./Accordion";
const accordionItems = [
  {
    id: 1,
    title: "What is React?",
    content:
      "React is a free and open-source front-end JavaScript library for building user interfaces based on components.",
  },
  {
    id: 2,
    title: "How does it work?",
    content:
      "React creates a virtual DOM (Document Object Model) in memory, where it does all the necessary manipulating, before making the changes in the browser DOM.",
  },
  {
    id: 3,
    title: "What are Hooks?",
    content:
      'Hooks are functions that let you "hook into" React state and lifecycle features from function components. They were introduced in React 16.8.',
  },
  {
    id: 4,
    title: "Can I use Flexbox?",
    content:
      "Yes, CSS Flexbox and Grid are fully compatible with React projects and the component structure.",
  },
];

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="accordion-container">
        <Accordion accordionItems={accordionItems} />
      </div>
    </>
  );
}

export default App;
