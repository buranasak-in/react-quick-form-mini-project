import MovieRadioList from "./MovieRadioList";

export default function SurveyForm({
  formValues,
  errors,
  movies,
  onChange,
  onReset,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="survey-form">
      <div className="field-group">
        <label htmlFor="name" className="field-label">
          ชื่อ<span className="required-mark">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="กรุณากรอกชื่อของคุณ"
          value={formValues.name}
          onChange={onChange}
          className={`field-input ${errors.name ? "field-input--error" : ""}`}
        />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>

      <div className="field-group">
        <label htmlFor="email" className="field-label">
          อีเมล<span className="required-mark">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@email.com"
          value={formValues.email}
          onChange={onChange}
          className={`field-input ${errors.email ? "field-input--error" : ""}`}
        />
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>

      <MovieRadioList
        movies={movies}
        selectedMovie={formValues.movie}
        onChange={onChange}
        error={errors.movie}
      />

      <div className="field-group">
        <label htmlFor="comment" className="field-label">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comment"
          name="comment"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={formValues.comment}
          onChange={onChange}
          className="field-textarea"
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onReset} className="btn btn-reset">
          รีเซ็ต
        </button>
        <button type="submit" className="btn btn-submit">
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}