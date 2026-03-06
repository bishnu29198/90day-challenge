import React, { useEffect, useMemo, useState } from "react";

export default function NinetyDayChallengeTracker() {
  const totalDays = 90;
  const weekCount = 12;
  const extraDays = 6;

  const dailyTasks = useMemo(
    () => [
      "Wake up with a plan",
      "Do one focused study/work session",
      "Exercise or walk",
      "Read or learn something useful",
      "Drink enough water",
      "Take care of your mind",
      "Sleep on time"
    ],
    []
  );

  const weekGoals = useMemo(
    () => [
      "Build discipline",
      "Fix routine",
      "Improve focus",
      "Strengthen body and mind",
      "Reduce distractions",
      "Level up skills",
      "Improve consistency",
      "Track energy and habits",
      "Push past excuses",
      "Upgrade self-respect",
      "Sharpen thinking",
      "Finish strong",
      "Final 6 days: prove it"
    ],
    []
  );

  const createInitialDays = () =>
    Array.from({ length: totalDays }, (_, i) => ({
      day: i + 1,
      done: false,
    }));

  const createInitialTasks = () =>
    dailyTasks.map((task) => ({
      task,
      done: false,
    }));

  const [days, setDays] = useState(() => {
    const saved = localStorage.getItem("challenge_days");
    return saved ? JSON.parse(saved) : createInitialDays();
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("challenge_tasks");
    return saved ? JSON.parse(saved) : createInitialTasks();
  });

  useEffect(() => {
    localStorage.setItem("challenge_days", JSON.stringify(days));
  }, [days]);

  useEffect(() => {
    localStorage.setItem("challenge_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const completedDays = days.filter((d) => d.done).length;
  const progress = Math.round((completedDays / totalDays) * 100);

  const toggleDay = (dayNumber) => {
    setDays((prev) =>
      prev.map((item) =>
        item.day === dayNumber ? { ...item, done: !item.done } : item
      )
    );
  };

  const toggleTask = (taskName) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.task === taskName ? { ...item, done: !item.done } : item
      )
    );
  };

  const resetAll = () => {
    const ok = window.confirm("Reset all progress?");
    if (!ok) return;
    setDays(createInitialDays());
    setTasks(createInitialTasks());
    localStorage.removeItem("challenge_days");
    localStorage.removeItem("challenge_tasks");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.heroCard}>
          <h1 style={styles.title}>90 Day Self Challenge</h1>
          <p style={styles.subtitle}>
            90 days = <strong>12 weeks + 6 days</strong>. Not 13 full weeks. Stop
            being vague. Track the work properly.
          </p>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Total Days</div>
              <div style={styles.statValue}>90</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Weeks</div>
              <div style={styles.statValue}>{weekCount}</div>
              <div style={styles.mutedText}>+ {extraDays} extra days</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Completed</div>
              <div style={styles.statValue}>{completedDays}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Progress</div>
              <div style={styles.statValue}>{progress}%</div>
            </div>
          </div>

          <div style={styles.progressOuter}>
            <div style={{ ...styles.progressInner, width: `${progress}%` }} />
          </div>

          <button style={styles.resetButton} onClick={resetAll}>
            Reset Progress
          </button>
        </div>

        <div style={styles.twoCol}>
          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Daily Self-Care Checklist</h2>
            <p style={styles.sectionText}>
              Basic things first. If you skip the basics, your challenge is fake.
            </p>

            <div style={styles.listWrap}>
              {tasks.map((item) => (
                <label key={item.task} style={styles.checkItem}>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleTask(item.task)}
                  />
                  <span style={styles.checkText}>{item.task}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.sectionTitle}>Weekly Focus</h2>
            <p style={styles.sectionText}>
              Every week needs a purpose. Random effort gives random results.
            </p>

            <div style={styles.weekList}>
              {weekGoals.map((goal, index) => (
                <div key={goal} style={styles.weekCard}>
                  <div style={styles.weekLabel}>
                    {index < 12 ? `Week ${index + 1}` : "Final Stretch"}
                  </div>
                  <div style={styles.weekGoal}>{goal}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>90 Day Tracker</h2>
          <p style={styles.sectionText}>
            Tick a day only if you actually did the work. Lying here is useless.
          </p>

          <div style={styles.dayGrid}>
            {days.map((item) => (
              <label
                key={item.day}
                style={{
                  ...styles.dayCard,
                  ...(item.done ? styles.dayCardDone : {}),
                }}
              >
                <div style={styles.daySmall}>Day</div>
                <div style={styles.dayNumber}>{item.day}</div>
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleDay(item.day)}
                />
              </label>
            ))}
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>Rules</h2>
          <div style={styles.rulesList}>
            <div>1. No fake progress.</div>
            <div>2. Miss a day? Accept it and fix the next day.</div>
            <div>3. Track daily.</div>
            <div>4. Become stronger, calmer, healthier, and more disciplined.</div>
            <div>5. Compete with your old self, not other people.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
    color: "#111827",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gap: "24px",
  },
  heroCard: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  title: {
    margin: 0,
    fontSize: "40px",
    lineHeight: 1.1,
  },
  subtitle: {
    marginTop: "12px",
    color: "#4b5563",
    fontSize: "18px",
    lineHeight: 1.6,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginTop: "24px",
  },
  statCard: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "18px",
  },
  statLabel: {
    color: "#6b7280",
    fontSize: "14px",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: 700,
    marginTop: "6px",
  },
  mutedText: {
    color: "#6b7280",
    fontSize: "14px",
    marginTop: "4px",
  },
  progressOuter: {
    marginTop: "20px",
    height: "14px",
    background: "#e5e7eb",
    borderRadius: "999px",
    overflow: "hidden",
  },
  progressInner: {
    height: "100%",
    background: "#2563eb",
    borderRadius: "999px",
  },
  resetButton: {
    marginTop: "18px",
    padding: "12px 18px",
    border: "none",
    borderRadius: "12px",
    background: "#111827",
    color: "white",
    fontSize: "14px",
    cursor: "pointer",
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "28px",
  },
  sectionText: {
    color: "#4b5563",
    marginTop: "10px",
    lineHeight: 1.6,
  },
  listWrap: {
    display: "grid",
    gap: "12px",
    marginTop: "18px",
  },
  checkItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    background: "#f9fafb",
  },
  checkText: {
    fontSize: "16px",
  },
  weekList: {
    display: "grid",
    gap: "12px",
    marginTop: "18px",
  },
  weekCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "14px",
    background: "#f9fafb",
  },
  weekLabel: {
    fontSize: "13px",
    color: "#6b7280",
  },
  weekGoal: {
    marginTop: "6px",
    fontWeight: 700,
  },
  dayGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))",
    gap: "12px",
    marginTop: "20px",
  },
  dayCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "12px",
    background: "#f9fafb",
    textAlign: "center",
    minHeight: "90px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "6px",
  },
  dayCardDone: {
    background: "#dbeafe",
    border: "1px solid #93c5fd",
  },
  daySmall: {
    fontSize: "12px",
    color: "#6b7280",
  },
  dayNumber: {
    fontSize: "22px",
    fontWeight: 700,
  },
  rulesList: {
    display: "grid",
    gap: "10px",
    marginTop: "14px",
    lineHeight: 1.6,
  },
};
