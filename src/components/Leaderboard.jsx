export default function Leaderboard({ rows }) {
  //   const table = Object.values(
  const summary = Object.values(
    rows.reduce((acc, r) => {
      const key = r.email || "Unknown Player";
      acc[key] ??= { email: key, total: 0 };
      acc[key].total += Number(r.points || 0);
      //   acc[r.email] ??= { email: r.email, total: 0 };
      //   acc[r.email].total += r.points;
      return acc;
    }, {})
  ).sort((a, b) => b.total - a.total);

  const yesNo = (v) => (v ? "Yes" : "No");

  return (
    // <div className="card">
    //   <div className="card-body">
    //     <h5 className="card-title mb-3">Leaderboard</h5>
    //     <div className="table-responsive">
    //       <table className="table table-striped table-bordered text-center">
    //         <thead className="table-dark">
    //           <tr>
    //             <th>Rank</th>
    //             <th>Player</th>
    //             <th>Total Points</th>
    //           </tr>
    //         </thead>
    //         <tbody>
    //           {table.length > 0 ? (
    //             table.map((r, i) => (
    //               <tr key={r.email}>
    //                 <td>{i + 1}</td>
    //                 <td>{r.email}</td>
    //                 <td>
    //                   <span className="badge text-bg-primary">{r.total}</span>
    //                 </td>
    //               </tr>
    //             ))
    //           ) : (
    //             <tr>
    //               <td colSpan="3" className="text-muted">
    //                 No data yet.
    //               </td>
    //             </tr>
    //           )}
    //         </tbody>
    //       </table>
    //     </div>
    //   </div>
    // </div>

    <div className="d-grid gap-4">
      {/* Summary leaderboard (Totals) */}
      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-3">Leaderboard (Totals)</h5>
          <div className="table-responsive">
            <table className="table table-striped table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Rank</th>
                  <th>Player</th>
                  <th>Total Points</th>
                </tr>
              </thead>
              <tbody>
                {summary.length > 0 ? (
                  summary.map((r, i) => (
                    <tr key={r.email}>
                      <td>{i + 1}</td>
                      <td>{r.email}</td>
                      <td>
                        <span className="badge text-bg-primary">{r.total}</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-muted">
                      No data yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Detailed leaderboard (Per Week) */}

      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-3">All Submissions (Details)</h5>
          <div className="table-responsive">
            <table className="table table-hover table-bordered align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Player</th>
                  <th>Date</th>
                  <th>Week</th>
                  <th>Played Full Game</th>
                  <th>Position</th>
                  <th>Result</th>
                  <th>Goals</th>
                  <th>Assists</th>
                  <th>Clean Sheet</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {rows.length > 0 ? (
                  rows.map((r, i) => (
                    <tr key={r.id || i}>
                      <td>{i + 1}</td>
                      <td className="text-start">{r.email}</td>
                      <td>{r.date || "—"}</td>
                      <td>{r.week || "—"}</td>
                      <td>{yesNo(r.playedFullGame)}</td>
                      <td>{r.position || "—"}</td>
                      <td
                        className={
                          r.result === "win"
                            ? "text-success"
                            : r.result === "loss"
                            ? "text-danger"
                            : ""
                        }
                      >
                        {r.result || "—"}
                      </td>
                      <td>{r.goals ?? 0}</td>
                      <td>{r.assists ?? 0}</td>
                      <td>{yesNo(r.cleanSheet)}</td>
                      <td>
                        <strong>{r.points ?? 0}</strong>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="text-muted">
                      No submissions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <small className="text-muted">
            Note: Filters (by week/player) and CSV export coming soon.
          </small>
        </div>
      </div>
    </div>
  );
}
