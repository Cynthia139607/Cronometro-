import React from "react";

function nowMs() {
  return Date.now();
}

function formatMs(ms) {
  const total = Math.max(0, ms);
  const h = Math.floor(total / 3600000);
  const m = Math.floor((total % 3600000) / 60000);
  const s = Math.floor((total % 60000) / 1000);
  const cs = Math.floor((total % 1000) / 10);
  const pad2 = (n) => String(n).padStart(2, "0");
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}.${pad2(cs)}`;
}

const TimersContext = React.createContext(null);

function initialTimer() {
  return {
    id: "main",
    name: "Cronómetro",
    designId: "classic",
    isRunning: false,
    baseElapsedMs: 0,
    startedAtMs: null,
    updatedAtMs: nowMs(),
    laps: [], // ✅ parciales
  };
}

function getElapsedMs(timer) {
  if (!timer.isRunning) return timer.baseElapsedMs;
  return timer.baseElapsedMs + (nowMs() - (timer.startedAtMs ?? nowMs()));
}

function reducer(state, action) {
  switch (action.type) {
    case "START": {
      const t = state.timer;
      if (t.isRunning) return state;
      const ts = nowMs();
      return {
        ...state,
        timer: { ...t, isRunning: true, startedAtMs: ts, updatedAtMs: ts },
      };
    }

    case "PAUSE": {
      const ts = nowMs();
      const t = state.timer;
      if (!t.isRunning) return state;
      const runMs = ts - (t.startedAtMs ?? ts);
      return {
        ...state,
        timer: {
          ...t,
          isRunning: false,
          startedAtMs: null,
          baseElapsedMs: t.baseElapsedMs + runMs,
          updatedAtMs: ts,
        },
      };
    }

    case "RESET": {
      const ts = nowMs();
      const t = state.timer;
      return {
        ...state,
        timer: {
          ...t,
          isRunning: false,
          startedAtMs: null,
          baseElapsedMs: 0,
          laps: [], // ✅ reiniciar borra parciales
          updatedAtMs: ts,
        },
      };
    }

    // ✅ Cambiar diseño sin iniciar y sin tocar tiempo
    case "SET_GLOBAL_DESIGN": {
      const t = state.timer;
      return {
        ...state,
        timer: { ...t, designId: action.designId, updatedAtMs: nowMs() },
      };
    }

    // ✅ Guardar parcial (lap)
    case "ADD_LAP": {
      const t = state.timer;
      const elapsed = getElapsedMs(t);
      const lap = {
        id: String(nowMs()) + String(Math.random()).slice(2, 6),
        elapsedMs: elapsed,
        createdAtMs: nowMs(),
      };
      return {
        ...state,
        timer: { ...t, laps: [lap, ...t.laps], updatedAtMs: nowMs() },
      };
    }

    // ✅ Limpiar parciales
    case "CLEAR_LAPS": {
      const t = state.timer;
      return {
        ...state,
        timer: { ...t, laps: [], updatedAtMs: nowMs() },
      };
    }

    default:
      return state;
  }
}

export function TimersProvider({ children }) {
  const [state, dispatch] = React.useReducer(reducer, { timer: initialTimer() });

  const api = React.useMemo(() => {
    return {
      state,
      dispatch,
      getElapsedMs: (t) => getElapsedMs(t),
      formatMs,
    };
  }, [state]);

  return <TimersContext.Provider value={api}>{children}</TimersContext.Provider>;
}

export function useTimers() {
  const ctx = React.useContext(TimersContext);
  if (!ctx) throw new Error("useTimers debe usarse dentro de TimersProvider");
  return ctx;
}
