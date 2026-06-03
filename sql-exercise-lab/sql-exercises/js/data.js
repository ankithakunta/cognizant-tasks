// data.js – All 25 SQL Exercise Questions + Solutions

const EXERCISES = [
  {
    id: 1,
    title: "User Upcoming Events",
    category: "user",
    problem: "Show a list of all upcoming events a user is registered for in their city, sorted by date.",
    sql: `SELECT
  u.full_name,
  e.title        AS event_title,
  e.city,
  e.start_date,
  e.end_date,
  e.status
FROM Users u
JOIN Registrations r
  ON u.user_id = r.user_id
JOIN Events e
  ON r.event_id = e.event_id
WHERE e.status = 'upcoming'
  AND e.city  = u.city
ORDER BY e.start_date ASC;`,
    explanation: "We JOIN Users → Registrations → Events, then filter for status='upcoming' and match the user's city to the event city. Results are sorted by start_date."
  },
  {
    id: 2,
    title: "Top Rated Events",
    category: "feedback",
    problem: "Identify events with the highest average rating, considering only those that have received at least 10 feedback submissions.",
    sql: `SELECT
  e.event_id,
  e.title,
  ROUND(AVG(f.rating), 2) AS avg_rating,
  COUNT(f.feedback_id)    AS feedback_count
FROM Events e
JOIN Feedback f
  ON e.event_id = f.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(f.feedback_id) >= 10
ORDER BY avg_rating DESC;`,
    explanation: "GROUP BY event, compute AVG(rating) and COUNT. The HAVING clause filters to events with at least 10 feedbacks. ORDER BY avg_rating DESC puts highest-rated first."
  },
  {
    id: 3,
    title: "Inactive Users",
    category: "user",
    problem: "Retrieve users who have not registered for any events in the last 90 days.",
    sql: `SELECT
  u.user_id,
  u.full_name,
  u.email,
  u.city
FROM Users u
WHERE u.user_id NOT IN (
  SELECT DISTINCT r.user_id
  FROM Registrations r
  WHERE r.registration_date >= DATE_SUB(CURDATE(), INTERVAL 90 DAY)
);`,
    explanation: "The subquery finds all users who registered within the past 90 days using DATE_SUB. The outer query selects users NOT in that set – i.e., inactive users."
  },
  {
    id: 4,
    title: "Peak Session Hours",
    category: "session",
    problem: "Count how many sessions are scheduled between 10 AM to 12 PM for each event.",
    sql: `SELECT
  e.event_id,
  e.title,
  COUNT(s.session_id) AS sessions_in_peak_hours
FROM Events e
JOIN Sessions s
  ON e.event_id = s.event_id
WHERE TIME(s.start_time) >= '10:00:00'
  AND TIME(s.start_time) <  '12:00:00'
GROUP BY e.event_id, e.title
ORDER BY sessions_in_peak_hours DESC;`,
    explanation: "TIME() extracts the time portion of start_time. We filter sessions starting between 10:00 and 12:00, group by event, and count the qualifying sessions."
  },
  {
    id: 5,
    title: "Most Active Cities",
    category: "user",
    problem: "List the top 5 cities with the highest number of distinct user registrations.",
    sql: `SELECT
  u.city,
  COUNT(DISTINCT r.user_id) AS distinct_registrations
FROM Users u
JOIN Registrations r
  ON u.user_id = r.user_id
GROUP BY u.city
ORDER BY distinct_registrations DESC
LIMIT 5;`,
    explanation: "JOIN Users to Registrations, group by city, and use COUNT(DISTINCT user_id) to count unique registering users per city. LIMIT 5 returns only the top 5."
  },
  {
    id: 6,
    title: "Event Resource Summary",
    category: "resource",
    problem: "Generate a report showing the number of resources (PDFs, images, links) uploaded for each event.",
    sql: `SELECT
  e.event_id,
  e.title,
  SUM(CASE WHEN r.resource_type = 'pdf'   THEN 1 ELSE 0 END) AS pdfs,
  SUM(CASE WHEN r.resource_type = 'image' THEN 1 ELSE 0 END) AS images,
  SUM(CASE WHEN r.resource_type = 'link'  THEN 1 ELSE 0 END) AS links,
  COUNT(r.resource_id)                                         AS total_resources
FROM Events e
LEFT JOIN Resources r
  ON e.event_id = r.event_id
GROUP BY e.event_id, e.title
ORDER BY total_resources DESC;`,
    explanation: "LEFT JOIN ensures events with no resources appear. Conditional SUM/CASE pivots counts by resource_type into separate columns. Total is a straight COUNT."
  },
  {
    id: 7,
    title: "Low Feedback Alerts",
    category: "feedback",
    problem: "List all users who gave feedback with a rating less than 3, along with their comments and associated event names.",
    sql: `SELECT
  u.full_name,
  u.email,
  e.title    AS event_name,
  f.rating,
  f.comments,
  f.feedback_date
FROM Feedback f
JOIN Users  u ON f.user_id  = u.user_id
JOIN Events e ON f.event_id = e.event_id
WHERE f.rating < 3
ORDER BY f.rating ASC, f.feedback_date DESC;`,
    explanation: "Simple multi-table JOIN filtering WHERE rating < 3. Results include user name, event title, rating, and comments. Ordered by rating ascending so worst come first."
  },
  {
    id: 8,
    title: "Sessions per Upcoming Event",
    category: "session",
    problem: "Display all upcoming events with the count of sessions scheduled for them.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  e.start_date,
  COUNT(s.session_id) AS session_count
FROM Events e
LEFT JOIN Sessions s
  ON e.event_id = s.event_id
WHERE e.status = 'upcoming'
GROUP BY e.event_id, e.title, e.city, e.start_date
ORDER BY e.start_date ASC;`,
    explanation: "Filter Events to status='upcoming', LEFT JOIN Sessions so events with 0 sessions still appear, GROUP BY event and count sessions."
  },
  {
    id: 9,
    title: "Organizer Event Summary",
    category: "event",
    problem: "For each event organizer, show the number of events created and their current status (upcoming, completed, cancelled).",
    sql: `SELECT
  u.user_id,
  u.full_name                                                         AS organizer,
  COUNT(e.event_id)                                                   AS total_events,
  SUM(CASE WHEN e.status = 'upcoming'   THEN 1 ELSE 0 END)           AS upcoming,
  SUM(CASE WHEN e.status = 'completed'  THEN 1 ELSE 0 END)           AS completed,
  SUM(CASE WHEN e.status = 'cancelled'  THEN 1 ELSE 0 END)           AS cancelled
FROM Users u
JOIN Events e
  ON u.user_id = e.organizer_id
GROUP BY u.user_id, u.full_name
ORDER BY total_events DESC;`,
    explanation: "JOIN Users to Events on organizer_id, then use conditional SUM(CASE WHEN) to pivot status counts into separate columns per organizer."
  },
  {
    id: 10,
    title: "Feedback Gap",
    category: "feedback",
    problem: "Identify events that had registrations but received no feedback at all.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  e.status,
  COUNT(r.registration_id) AS total_registrations
FROM Events e
JOIN Registrations r
  ON e.event_id = r.event_id
WHERE e.event_id NOT IN (
  SELECT DISTINCT event_id
  FROM Feedback
)
GROUP BY e.event_id, e.title, e.city, e.status
ORDER BY total_registrations DESC;`,
    explanation: "Subquery finds event_ids that have at least one feedback row. The outer query joins Events with Registrations (so only events with registrations appear) and excludes events in that subquery set."
  },
  {
    id: 11,
    title: "Daily New User Count",
    category: "user",
    problem: "Find the number of users who registered each day in the last 7 days.",
    sql: `SELECT
  registration_date,
  COUNT(user_id) AS new_users
FROM Users
WHERE registration_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
GROUP BY registration_date
ORDER BY registration_date ASC;`,
    explanation: "Filter Users to the last 7 days using DATE_SUB(CURDATE(), INTERVAL 7 DAY), then GROUP BY registration_date and COUNT users for each day."
  },
  {
    id: 12,
    title: "Event with Maximum Sessions",
    category: "session",
    problem: "List the event(s) with the highest number of sessions.",
    sql: `SELECT
  e.event_id,
  e.title,
  COUNT(s.session_id) AS session_count
FROM Events e
JOIN Sessions s
  ON e.event_id = s.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(s.session_id) = (
  SELECT MAX(cnt)
  FROM (
    SELECT COUNT(session_id) AS cnt
    FROM Sessions
    GROUP BY event_id
  ) AS sub
)
ORDER BY e.title;`,
    explanation: "The inner subquery computes session count per event. The outer subquery finds the maximum. HAVING filters to only events matching that maximum, handling ties."
  },
  {
    id: 13,
    title: "Average Rating per City",
    category: "feedback",
    problem: "Calculate the average feedback rating of events conducted in each city.",
    sql: `SELECT
  e.city,
  ROUND(AVG(f.rating), 2) AS avg_rating,
  COUNT(f.feedback_id)    AS total_feedback
FROM Events e
JOIN Feedback f
  ON e.event_id = f.event_id
GROUP BY e.city
ORDER BY avg_rating DESC;`,
    explanation: "JOIN Events and Feedback, group by the event's city, compute AVG(rating). ROUND(..., 2) keeps it to two decimal places."
  },
  {
    id: 14,
    title: "Most Registered Events",
    category: "event",
    problem: "List top 3 events based on the total number of user registrations.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  e.status,
  COUNT(r.registration_id) AS registration_count
FROM Events e
JOIN Registrations r
  ON e.event_id = r.event_id
GROUP BY e.event_id, e.title, e.city, e.status
ORDER BY registration_count DESC
LIMIT 3;`,
    explanation: "Join Events to Registrations, group by event, count registrations, sort descending, and LIMIT 3 to get the top 3 most-registered events."
  },
  {
    id: 15,
    title: "Event Session Time Conflict",
    category: "session",
    problem: "Identify overlapping sessions within the same event (i.e., session start and end times that conflict).",
    sql: `SELECT
  s1.event_id,
  s1.session_id  AS session_a,
  s1.title       AS title_a,
  s1.start_time  AS start_a,
  s1.end_time    AS end_a,
  s2.session_id  AS session_b,
  s2.title       AS title_b,
  s2.start_time  AS start_b,
  s2.end_time    AS end_b
FROM Sessions s1
JOIN Sessions s2
  ON  s1.event_id   = s2.event_id
  AND s1.session_id < s2.session_id
  AND s1.start_time < s2.end_time
  AND s1.end_time   > s2.start_time
ORDER BY s1.event_id, s1.start_time;`,
    explanation: "Self-join Sessions on the same event_id. The overlap condition is: A.start < B.end AND A.end > B.start. Using s1.session_id < s2.session_id avoids duplicate pairs."
  },
  {
    id: 16,
    title: "Unregistered Active Users",
    category: "user",
    problem: "Find users who created an account in the last 30 days but haven't registered for any events.",
    sql: `SELECT
  u.user_id,
  u.full_name,
  u.email,
  u.city,
  u.registration_date
FROM Users u
WHERE u.registration_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
  AND u.user_id NOT IN (
    SELECT DISTINCT user_id
    FROM Registrations
  )
ORDER BY u.registration_date DESC;`,
    explanation: "Filter Users registered in the last 30 days, then exclude those whose user_id appears in the Registrations table. These are new accounts that never signed up for an event."
  },
  {
    id: 17,
    title: "Multi-Session Speakers",
    category: "session",
    problem: "Identify speakers who are handling more than one session across all events.",
    sql: `SELECT
  speaker_name,
  COUNT(session_id)              AS total_sessions,
  GROUP_CONCAT(title ORDER BY start_time SEPARATOR ' | ') AS sessions
FROM Sessions
GROUP BY speaker_name
HAVING COUNT(session_id) > 1
ORDER BY total_sessions DESC;`,
    explanation: "Group Sessions by speaker_name, count how many sessions each speaker has, and use HAVING COUNT > 1. GROUP_CONCAT lists all their session titles for context."
  },
  {
    id: 18,
    title: "Resource Availability Check",
    category: "resource",
    problem: "List all events that do not have any resources uploaded.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  e.status,
  e.start_date
FROM Events e
LEFT JOIN Resources r
  ON e.event_id = r.event_id
WHERE r.resource_id IS NULL
ORDER BY e.start_date ASC;`,
    explanation: "LEFT JOIN Events to Resources keeps all events including those with no matching rows in Resources. WHERE r.resource_id IS NULL isolates events with no resources."
  },
  {
    id: 19,
    title: "Completed Events with Feedback Summary",
    category: "event",
    problem: "For completed events, show total registrations and average feedback rating.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  COUNT(DISTINCT r.registration_id)  AS total_registrations,
  ROUND(AVG(f.rating), 2)            AS avg_feedback_rating,
  COUNT(DISTINCT f.feedback_id)      AS feedback_count
FROM Events e
LEFT JOIN Registrations r ON e.event_id = r.event_id
LEFT JOIN Feedback       f ON e.event_id = f.event_id
WHERE e.status = 'completed'
GROUP BY e.event_id, e.title, e.city
ORDER BY avg_feedback_rating DESC;`,
    explanation: "Filter to completed events. LEFT JOINs to Registrations and Feedback ensure events with zero of either still appear. COUNT(DISTINCT) prevents double-counting."
  },
  {
    id: 20,
    title: "User Engagement Index",
    category: "user",
    problem: "For each user, calculate how many events they attended and how many feedbacks they submitted.",
    sql: `SELECT
  u.user_id,
  u.full_name,
  u.city,
  COUNT(DISTINCT r.event_id)  AS events_registered,
  COUNT(DISTINCT f.feedback_id) AS feedbacks_submitted
FROM Users u
LEFT JOIN Registrations r ON u.user_id = r.user_id
LEFT JOIN Feedback       f ON u.user_id = f.user_id
GROUP BY u.user_id, u.full_name, u.city
ORDER BY events_registered DESC, feedbacks_submitted DESC;`,
    explanation: "LEFT JOINs to both Registrations and Feedback so all users appear even if they have no activity. COUNT(DISTINCT) on separate tables prevents cartesian product inflation."
  },
  {
    id: 21,
    title: "Top Feedback Providers",
    category: "feedback",
    problem: "List top 5 users who have submitted the most feedback entries.",
    sql: `SELECT
  u.user_id,
  u.full_name,
  u.email,
  COUNT(f.feedback_id) AS feedback_count
FROM Users u
JOIN Feedback f
  ON u.user_id = f.user_id
GROUP BY u.user_id, u.full_name, u.email
ORDER BY feedback_count DESC
LIMIT 5;`,
    explanation: "JOIN Users and Feedback, group by user, count feedback entries per user, sort descending, and LIMIT 5."
  },
  {
    id: 22,
    title: "Duplicate Registrations Check",
    category: "event",
    problem: "Detect if a user has been registered more than once for the same event.",
    sql: `SELECT
  user_id,
  event_id,
  COUNT(registration_id) AS registration_count
FROM Registrations
GROUP BY user_id, event_id
HAVING COUNT(registration_id) > 1
ORDER BY registration_count DESC;`,
    explanation: "Group Registrations by (user_id, event_id) pair and use HAVING COUNT > 1. Any rows returned indicate duplicate registrations for the same event."
  },
  {
    id: 23,
    title: "Registration Trends",
    category: "event",
    problem: "Show a month-wise registration count trend over the past 12 months.",
    sql: `SELECT
  DATE_FORMAT(registration_date, '%Y-%m') AS month,
  COUNT(registration_id)                  AS registrations
FROM Registrations
WHERE registration_date >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
GROUP BY DATE_FORMAT(registration_date, '%Y-%m')
ORDER BY month ASC;`,
    explanation: "DATE_FORMAT extracts Year-Month from registration_date. Filter to the last 12 months, group and count per month, and order chronologically."
  },
  {
    id: 24,
    title: "Average Session Duration per Event",
    category: "session",
    problem: "Compute the average duration (in minutes) of sessions in each event.",
    sql: `SELECT
  e.event_id,
  e.title,
  ROUND(
    AVG(
      TIMESTAMPDIFF(MINUTE, s.start_time, s.end_time)
    ), 2
  ) AS avg_duration_minutes
FROM Events e
JOIN Sessions s
  ON e.event_id = s.event_id
GROUP BY e.event_id, e.title
ORDER BY avg_duration_minutes DESC;`,
    explanation: "TIMESTAMPDIFF(MINUTE, start_time, end_time) calculates each session's duration in minutes. AVG aggregates across all sessions per event. ROUND keeps 2 decimal places."
  },
  {
    id: 25,
    title: "Events Without Sessions",
    category: "event",
    problem: "List all events that currently have no sessions scheduled under them.",
    sql: `SELECT
  e.event_id,
  e.title,
  e.city,
  e.status,
  e.start_date
FROM Events e
LEFT JOIN Sessions s
  ON e.event_id = s.event_id
WHERE s.session_id IS NULL
ORDER BY e.start_date ASC;`,
    explanation: "LEFT JOIN Events to Sessions keeps all events including those with no sessions. WHERE s.session_id IS NULL filters to only those without any session rows."
  }
];

// Category metadata
const CATEGORIES = {
  user:     { label: "User",     color: "#4ade80" },
  event:    { label: "Event",    color: "#60a5fa" },
  session:  { label: "Session",  color: "#fb923c" },
  feedback: { label: "Feedback", color: "#f472b6" },
  resource: { label: "Resource", color: "#34d399" }
};
