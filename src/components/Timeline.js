/**
 * Payment status timeline
 * events: [{label, date, actor}]
 */
import React from "react";
export default function Timeline({ events = [] }) {
  return (
    <div className="timeline">
      {events.map((e, i) => (
        <div key={i} className="timeline-event">
          <div className="dot" />
          <div className="content">
            <strong>{e.label}</strong>
            <div>{new Date(e.date).toLocaleString()}</div>
            {e.actor && <div>By: {e.actor}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
