import { useState } from "react";

export default function SideSearch({
  onChange,
  onSubmit,
  onReset,
}) {
  const [firstInput, setFirstInput] = useState("");
  const [secondInput, setSecondInput] = useState("");

  const handleFirstChange = (e) => {
    const val = e.target.value;
    setFirstInput(val);
    onChange?.({ firstInput: val, secondInput });
  };

  const handleSecondChange = (e) => {
    const val = e.target.value;
    setSecondInput(val);
    onChange?.({ firstInput, secondInput: val });
  };

  const handleReset = () => {
    setFirstInput("");
    setSecondInput("");
    onReset?.();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({ firstInput, secondInput });
  };

  return (
    <section className="sidesearch-section">

      <form className="sidesearch-form-panel" onSubmit={handleFormSubmit}>
        <div className="sidesearch-field">
          <label htmlFor="sidesearch-input-1" className="sidesearch-label">
            Title
          </label>
          <input
            id="sidesearch-input-1"
            type="text"
            className="sidesearch-input"
            placeholder="Input Text"
            value={firstInput}
            onChange={handleFirstChange}
          />
        </div>

        <div className="sidesearch-field">
          <label htmlFor="sidesearch-input-2" className="sidesearch-label">
            Title
          </label>
          <input
            id="sidesearch-input-2"
            type="text"
            className="sidesearch-input"
            placeholder="Input Text"
            value={secondInput}
            onChange={handleSecondChange}
          />
        </div>

        <div className="sidesearch-note-box">
          <h3 className="sidesearch-h1">Heading 1</h3>
          <h4 className="sidesearch-h2">Heading 2</h4>
        </div>

        <div className="sidesearch-actions">
          <button
            type="button"
            className="sidesearch-btn"
            onClick={handleReset}
          >
            Button
          </button>
          <button type="submit" className="sidesearch-btn">
            Button
          </button>
        </div>
      </form>
    </section>
  );
}