export default function SurveySummary({ submittedData, onRestart }) {
  return (
    <section className="summary-box">
      <h2 className="summary-heading">สรุปผลการสำรวจ</h2>

      <div className="summary-list">
        <p className="summary-row">
          <span className="summary-label">ชื่อ: </span>
          {submittedData.name}
        </p>
        <p className="summary-row">
          <span className="summary-label">อีเมล: </span>
          {submittedData.email}
        </p>
        <p className="summary-row">
          <span className="summary-label">ภาพยนตร์ที่เลือก: </span>
          {submittedData.movie}
        </p>
        <p className="summary-row">
          <span className="summary-label">ความคิดเห็น: </span>
          {submittedData.comment.trim() ? submittedData.comment : "-"}
        </p>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onRestart} className="btn btn-submit">
          เริ่มทำแบบสำรวจใหม่
        </button>
      </div>
    </section>
  );
}