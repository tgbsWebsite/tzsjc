export default function Loader() {
  return (
    <div className="entry-loader" role="status" aria-label="Loading website">
      <div className="entry-loader__wordmark" aria-hidden="true">
        <span className="entry-loader__monogram">TZSJC</span>
        <span className="entry-loader__rule" />
        <span className="entry-loader__caption">Junior College</span>
      </div>
      <div className="entry-loader__progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
