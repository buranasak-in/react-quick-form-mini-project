const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSurvey(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!values.email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!values.movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
}