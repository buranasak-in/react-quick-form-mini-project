export default function MovieRadioList({
  movies,
  selectedMovie,
  onChange,
  error,
}) {
  return (
    <fieldset className="radio-fieldset">
      <legend className="field-label">
        เลือกหนังที่คุณชอบ<span className="required-mark">*</span>
      </legend>

      <div className="radio-list">
        {movies.map((movie) => {
          const isSelected = selectedMovie === movie.title;

          return (
            <label
              key={movie.title}
              className={`radio-item ${isSelected ? "radio-item--selected" : ""}`}
            >
              <input
                type="radio"
                name="movie"
                value={movie.title}
                checked={isSelected}
                onChange={onChange}
                className="radio-input"
              />
              <span className="radio-content">
                <span className="radio-title">
                  {movie.title} ({movie.year})
                </span>
                <span className="radio-meta">Director: {movie.director}</span>
              </span>
            </label>
          );
        })}
      </div>

      {error && <p className="field-error">{error}</p>}
    </fieldset>
  );
}