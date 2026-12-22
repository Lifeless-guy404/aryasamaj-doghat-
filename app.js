
// Add confirmed events here when their poster/invitation files exist.
const upcomingEvents = []

const notification = document.getElementById("eventNotification");
const notificationTitle = document.getElementById("eventNotificationTitle");
const notificationDate = document.getElementById("eventNotificationDate");
const notificationDownload = document.getElementById("eventNotificationDownload");
const notificationClose = document.getElementById("eventNotificationClose");

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function showUpcomingEvent() {
  if (!notification || !notificationTitle || !notificationDate || !notificationDownload) return;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayString = getLocalDateString(today);

  const eligibleEvents = upcomingEvents
    .filter(event => {
      const eventDate = new Date(`${event.date}T00:00:00`);
      const daysAway = Math.round(
        (eventDate - today) / 86400000
      );

      return (
        !Number.isNaN(eventDate.getTime()) &&
        event.date >= todayString &&
        daysAway <= 10 &&
        daysAway >= 0 &&
        event.title &&
        event.file
      );
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  if (eligibleEvents.length === 0) return;

  // Show the nearest upcoming event.
  const event = eligibleEvents[0];

  notificationTitle.textContent = event.title;

  const eventDate = new Date(`${event.date}T00:00:00`);
  notificationDate.textContent =
    eventDate.toLocaleDateString("hi-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  notificationDownload.href = event.file;
  notificationDownload.download = "";

  notification.hidden = false;
}

notificationClose?.addEventListener("click", () => {
  notification.hidden = true;
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", showUpcomingEvent);
} else {
  showUpcomingEvent();
}
