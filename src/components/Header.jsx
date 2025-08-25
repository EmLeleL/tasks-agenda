import { useState } from "react";

import Button from "./Button.jsx";
import "./Header.css"

const Header = ({form, setForm}) => {

  function handleSubmit(e) {
    e.preventDefault();             // prevent page reload
    if ((!form.input.trim()) | (!form.description.trim()) | (!form.status))
       return;      // prevent empty tasks or description or no tag
    setForm((prev) => ({
      ...prev,
      tasks: [...prev.tasks, {title: prev.input, text: prev.description, status: prev.status}],    // add new task
      description : "",                      // clear textarea
      input: "" ,                            // clear input
      status: null,                          // clear status
    }));
    
  }

  return (
    <header className="header">
        <div>
          <h2>TASKS AGENDA</h2>
          <form className="header-block" onSubmit={handleSubmit}>
            <div className="input-container">
              <input
                type="text"
                value={form.input}    // control of displayed input and can clear it; not possible otherwise
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, input: e.target.value }))   // spread operator (...prev) needed otherwise only input is updated. The other values become undefined causing an error when other functions look for their updated value
                }
                placeholder="Add a task..."
              />
              {/* Description textarea */}
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Task description..."
            />
            </div>
            <div className="buttons-group">
              <div className="status-buttons">
                <Button
                  label="On-Time"
                  active={form.status === "On-Time"}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, status: "On-Time" }))
                  }
                />
                <Button
                  label="Approaching"
                  active={form.status === "Approaching"}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, status: "Approaching" }))
                  }
                />
                <Button
                  label="Late"
                  active={form.status === "Late"}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, status: "Late" }))
                  }
                />
              </div>
              <button className="header-block-button" type="submit">+ Add Task</button>
            </div>
          </form>
        </div>
      </header>
  )
}

export default Header