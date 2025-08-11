// import { useState } from "react";

// export default function ContributionForm({ user, onSubmitContribution }) {
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const f = new FormData(e.currentTarget);

//     const playedFullGame = !!f.get("playedFullGame");
//     const position = f.get("position");
//     const result = f.get("result");

//     const data = {
//       id: crypto.randomUUID(),
//       email: user.email,
//       week: f.get("week"),
//       playedFullGame,
//       position,
//       result,
//       goals: Number(f.get("goals") || 0),
//       assists: Number(f.get("assists") || 0),
//       cleanSheet: !!f.get("cleanSheet"),
//     };
//     data.points =
//       data.goals * 5 +
//       data.assists * 3 +
//       (data.cleanSheet && playedFullGame && position === "defender" ? 4 : 0) +
//       (data.cleanSheet && playedFullGame && position === "midfielder" ? 1 : 0) +
//       (result === "win" ? 3 : result === "draw" ? 1 : 0) +
//       //   data.motm * 2 +
//       //   (data.cleanSheet ? 4 : 0);
//       onSubmitContribution(data);
//     e.currentTarget.reset();
//     setLoading(false);
//   };

//   return (
//     <div className="card">
//       <div className="card-body">
//         <h5 className="card-title mb-3">Add Weekly Contribution</h5>
//         <form className="vstack gap-3" onSubmit={handleSubmit}>
//           {/* week */}
//           <div>
//             <label className="form-label">Week</label>
//             <input
//               type="date"
//               className="form-control"
//               //   placeholder="e.g., 2025-08-W2"
//               required
//             />
//           </div>

//           {/* Played Full Game */}
//           <div className="form-check form-switch">
//             <input
//               className="form-check-input"
//               type="checkbox"
//               name="playedFullGame"
//               id="playedFullGame"
//               role="switch"
//             />
//             <label className="form-check-label" htmlFor="playedFullGame">
//               Played Full Game?
//             </label>
//           </div>

//           {/* Position */}
//           <div>
//             <label className="form-label">Position</label>
//             <select
//               name="position"
//               className="form-select"
//               defaultValue="midfielder"
//               required
//             >
//               <option value="GK">Goalkeeper</option>
//               <option value="DEF">Defender</option>
//               <option value="MID">Midfielder</option>
//               <option value="FWD">Forward</option>
//               <option value="SUB">Substitute</option>
//             </select>
//           </div>

//           {/* Match Result */}
//           <div>
//             <label className="form-label d-block">Match Result</label>
//             <div className="form-check form-check-inline">
//               <input
//                 className="form-check-input"
//                 type="radio"
//                 name="result"
//                 id="resultWin"
//                 value="win"
//                 defaultChecked
//               />
//               <label className="form-check-label" htmlFor="resultWin">
//                 Win
//               </label>
//             </div>
//             <div className="form-check form-check-inline">
//               <input
//                 className="form-check-input"
//                 type="radio"
//                 name="result"
//                 id="resultDraw"
//                 value="draw"
//               />
//               <label className="form-check-label" htmlFor="resultDraw">
//                 Draw
//               </label>
//             </div>
//             <div className="form-check form-check-inline">
//               <input
//                 className="form-check-input"
//                 type="radio"
//                 name="result"
//                 id="resultLoss"
//                 value="loss"
//               />
//               <label className="form-check-label" htmlFor="resultLoss">
//                 Loss
//               </label>
//             </div>
//           </div>

//           {/* Goals, Assists, Clean Sheet */}
//           <div className="row g-2">
//             <div className="col">
//               <label className="form-label">Goals</label>
//               <input
//                 name="goals"
//                 type="number"
//                 min="0"
//                 className="form-control"
//                 placeholder="0"
//                 defaultValue={0}
//               />
//             </div>
//             <div className="col">
//               <label className="form-label">Assists</label>

//               <input
//                 name="assists"
//                 type="number"
//                 min="0"
//                 className="form-control"
//                 placeholder="0"
//                 defaultValue={0}
//               />
//             </div>
//           </div>

//           <div className="form-check">
//             <input
//               className="form-check-input"
//               type="checkbox"
//               name="cleanSheet"
//               id="cleansheet"
//             />
//             <label className="form-check-label" htmlFor="cs">
//               Clean Sheet
//             </label>
//           </div>

//           <button className="btn btn-primary" disabled={loading}>
//             {loading ? "Saving..." : "Submit"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";

function isoWeekStringFromDateStr(dateStr) {
  // dateStr: "YYYY-MM-DD"
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00"); // avoid TZ surprises
  // ISO week: Thursday of this week determines the year
  const target = new Date(d.valueOf());
  const dayNr = (d.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  target.setUTCDate(target.getUTCDate() - dayNr + 3); // move to Thursday
  const firstThursday = new Date(Date.UTC(target.getUTCFullYear(), 0, 4));
  const firstThursdayDayNr = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstThursdayDayNr + 3);

  const weekNo =
    1 + Math.round((target - firstThursday) / (7 * 24 * 3600 * 1000));
  const isoYear = target.getUTCFullYear();
  const ww = String(weekNo).padStart(2, "0");
  return `${isoYear}-W${ww}`;
}

export default function ContributionForm({ user, onSubmitContribution }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const f = new FormData(e.currentTarget);

      const playedFullGame = !!f.get("playedFullGame");
      const position = f.get("position"); // "GK" | "DEF" | "MID" | "FWD" | "SUB"
      const result = f.get("result"); // "win" | "draw" | "loss"

      const goals = Number(f.get("goals") || 0);
      const assists = Number(f.get("assists") || 0);
      const cleanSheet = !!f.get("cleanSheet");

      // NEW: date from calendar + derived ISO week string
      const date = f.get("date"); // "YYYY-MM-DD"
      const week = isoWeekStringFromDateStr(date); // "YYYY-Www"

      const data = {
        id: crypto.randomUUID(),
        email: user.email,
        date, // keep the exact date
        week, // derived ISO week string for grouping/sorting
        playedFullGame,
        position,
        result,
        goals,
        assists,
        cleanSheet,
      };

      // Points model (you can tune later)
      let points = goals * 5 + assists * 3 + (cleanSheet ? 4 : 0);
      points += playedFullGame ? 2 : 0;
      points += result === "win" ? 3 : result === "draw" ? 1 : 0;
      if (cleanSheet && position === "DEF") points += 2; // small DEF bonus
      if (cleanSheet && position === "MID") points += 1; // small MID bonus
      data.points = points;

      onSubmitContribution(data);
      e.currentTarget.reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title mb-3">Add Weekly Contribution</h5>
        <form className="vstack gap-3" onSubmit={handleSubmit}>
          {/* Date (calendar) */}
          <div>
            <label className="form-label">Date</label>
            <input name="date" type="date" className="form-control" required />
          </div>

          {/* Position */}
          <div>
            <label className="form-label">Position</label>
            <select
              name="position"
              className="form-select"
              defaultValue="MID"
              required
            >
              <option value="GK">Goalkeeper</option>
              <option value="DEF">Defender</option>
              <option value="MID">Midfielder</option>
              <option value="FWD">Forward</option>
              <option value="SUB">Substitute</option>
            </select>
          </div>

          {/* Match Result */}
          <div>
            <label className="form-label d-block">Match Result</label>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="result"
                id="resultWin"
                value="win"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="resultWin">
                Win
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="result"
                id="resultDraw"
                value="draw"
              />
              <label className="form-check-label" htmlFor="resultDraw">
                Draw
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="result"
                id="resultLoss"
                value="loss"
              />
              <label className="form-check-label" htmlFor="resultLoss">
                Loss
              </label>
            </div>
          </div>

          {/* Goals & Assists */}
          <div className="row g-2">
            <div className="col">
              <label className="form-label">Goals</label>
              <input
                name="goals"
                type="number"
                min="0"
                className="form-control"
                placeholder="0"
                defaultValue={0}
              />
            </div>
            <div className="col">
              <label className="form-label">Assists</label>
              <input
                name="assists"
                type="number"
                min="0"
                className="form-control"
                placeholder="0"
                defaultValue={0}
              />
            </div>
          </div>

          {/* Played Full Game */}
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              name="playedFullGame"
              id="playedFullGame"
              role="switch"
            />
            <label className="form-check-label" htmlFor="playedFullGame">
              Played Full Game?
            </label>
          </div>

          {/* Clean Sheet */}
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="cleanSheet"
              id="cleansheet"
            />
            <label className="form-check-label" htmlFor="cleansheet">
              Clean Sheet
            </label>
          </div>

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
