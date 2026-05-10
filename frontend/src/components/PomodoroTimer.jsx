import { useEffect, useState } from "react";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const PomodoroTimer = () => {
  const [seconds, setSeconds] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev > 1) return prev - 1;
        if (!isBreak) setSessions((count) => count + 1);
        const nextIsBreak = !isBreak;
        setIsBreak(nextIsBreak);
        return nextIsBreak ? BREAK_SECONDS : FOCUS_SECONDS;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, isBreak]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="glass-card p-5">
      <h3 className="text-lg font-semibold">{isBreak ? "Break Time" : "Focus Time"}</h3>
      <p className="mt-3 text-4xl font-bold text-blue-400">{minutes}:{secs}</p>
      <p className="mt-2 text-sm text-slate-300">Completed sessions: {sessions}</p>
      <div className="mt-4 flex gap-2">
        <button className="rounded-lg bg-blue-600 px-3 py-2 text-sm" onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button
          className="rounded-lg bg-slate-700 px-3 py-2 text-sm"
          onClick={() => {
            setRunning(false);
            setIsBreak(false);
            setSeconds(FOCUS_SECONDS);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
