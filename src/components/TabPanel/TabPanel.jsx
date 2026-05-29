import { useMemo, useState } from 'react';
import { Heading } from '../Heading/Heading.jsx';
import { Paragraph } from '../Paragraph/Paragraph.jsx';

export function TabPanel({ tabs, defaultTabId }) {
  const initialTabId = defaultTabId ?? tabs[0]?.id;
  const [activeTabId, setActiveTabId] = useState(initialTabId);

  const activeTab = useMemo(
    () => tabs.find((tab) => tab.id === activeTabId) ?? tabs[0],
    [activeTabId, tabs],
  );

  if (!activeTab) {
    return null;
  }

  return (
    <section className="tab-panel" aria-label="Content tabs">
      <div className="tab-list" role="tablist" aria-label="Available sections">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;

          return (
            <button
              aria-controls={`panel-${tab.id}`}
              aria-selected={isActive}
              className="tab-button"
              id={`tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              role="tab"
              type="button"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <article
        aria-labelledby={`tab-${activeTab.id}`}
        className="tab-content"
        id={`panel-${activeTab.id}`}
        role="tabpanel"
      >
        {activeTab.eyebrow ? <p className="tab-eyebrow">{activeTab.eyebrow}</p> : null}
        <Heading>{activeTab.heading}</Heading>
        <Paragraph>{activeTab.paragraph}</Paragraph>
      </article>
    </section>
  );
}
