import { useState } from "react";
import { movies } from "./constants/movies";
import { validateSurvey } from "./utils/validation";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";
import "./styles/survey.css";

const INITIAL_VALUES = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

export default function App() {
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleReset = () => {
    setFormValues(INITIAL_VALUES);
    setErrors({});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateSurvey(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const handleRestart = () => {
    setFormValues(INITIAL_VALUES);
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="survey-page">
      <main className="survey-card">
        <header className="survey-header">
          <span className="survey-icon" aria-hidden="true">
            🎬
          </span>
          <h1 className="survey-title">Movie Survey</h1>
        </header>

        <div className="survey-body">
          {isSubmitted ? (
            <SurveySummary submittedData={formValues} onRestart={handleRestart} />
          ) : (
            <SurveyForm
              formValues={formValues}
              errors={errors}
              movies={movies}
              onChange={handleChange}
              onReset={handleReset}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </main>
    </div>
  );
}