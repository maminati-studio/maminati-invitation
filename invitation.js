"use strict";

function guestName(hash) {
  const raw = new URLSearchParams(hash.replace(/^#/, "")).get("to") || "";
  return Array.from(raw.trim()).slice(0, 70).join("") || "Tamu Undangan";
}

function countdown(sessions, now) {
  const next = sessions.find(item => Date.parse(item.end) > now);
  if (!next) return "Terima kasih atas doa dan kehadiran Anda.";
  const minutes = Math.ceil((Date.parse(next.start) - now) / 60000);
  if (minutes <= 0) return next.name + " sedang berlangsung.";
  return next.name + " dalam " + Math.floor(minutes / 1440) + " hari " +
    Math.floor(minutes / 60) % 24 + " jam " + minutes % 60 + " menit";
}

function calendar(data, now = new Date()) {
  const stamp = value => new Date(value).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const escape = text => text.replace(/\\/g, "\\\\").replace(/\r\n?|\n/g, "\\n").replace(/[,;]/g, "\\$&");
  const fold = text => {
    let line = "", bytes = 0;
    for (const c of text) {
      const size = new TextEncoder().encode(c).length;
      if (bytes + size > 75) { line += "\r\n "; bytes = 1; }
      bytes += size;
      line += c;
    }
    return line;
  };
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Maminati Studio//Invitation//ID"];
  data.sessions.forEach((s, index) => {
    if (!(Date.parse(s.start) < Date.parse(s.end))) throw Error("Periksa waktu acara");
    const key = encodeURIComponent(data.couple.join("-"));
    lines.push("BEGIN:VEVENT", "UID:" + key + "-" + stamp(s.start) + "-" + index + "@maminati.invalid",
      "DTSTAMP:" + stamp(now), "DTSTART:" + stamp(s.start), "DTEND:" + stamp(s.end),
      "SUMMARY:" + escape(s.name + " · " + data.couple.join(" & ")),
      "LOCATION:" + escape(s.place), "END:VEVENT");
  });
  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}

function render(data) {
  const byId = id => document.getElementById(id);
  const text = (id, value) => { byId(id).textContent = value; };
  const couple = data.couple.join(" & ");
  const day = new Intl.DateTimeFormat("id-ID", { timeZone: data.zone, dateStyle: "full" });
  const time = new Intl.DateTimeFormat("id-ID", { timeZone: data.zone, hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  document.title = "Undangan · " + couple;
  text("couple", couple);
  text("signature", couple);
  text("seal", data.couple.map(name => Array.from(name)[0]).join("·"));
  text("message", data.message);
  const date = new Date(data.sessions[0].start);
  text("day", day.format(date));
  text("year", new Intl.DateTimeFormat("id-ID", {year:"numeric", timeZone:data.zone}).format(date));
  const personalize = () => document.querySelectorAll(".guest").forEach(el => {
    el.textContent = guestName(location.hash);
  });
  personalize();
  window.addEventListener("hashchange", personalize);
  for (const s of data.sessions) {
    const block = document.createElement("section");
    const title = document.createElement("h3");
    title.textContent = s.name;
    const start = new Date(s.start), end = new Date(s.end);
    const hours = document.createElement("p");
    hours.textContent = day.format(start) + " · " + time.format(start) + " – " +
      (day.format(start) === day.format(end) ? "" : day.format(end) + " · ") + time.format(end);
    const place = document.createElement("p");
    place.textContent = s.place;
    block.append(title, hours, place);
    byId("events").append(block);
  }
  const tick = () => text("timer", countdown(data.sessions, Date.now()));
  tick();
  setInterval(tick, 15000);
  byId("calendar").href = URL.createObjectURL(new Blob([calendar(data)], { type: "text/calendar;charset=utf-8" }));
  function toggle(open) {
    byId("open").setAttribute("aria-expanded", String(open));
    byId("cover").hidden = open;
    byId("letter").hidden = !open;
    (open ? document.querySelector("h2.guest") : byId("open")).focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
  byId("open").onclick = () => toggle(true);
  byId("close").onclick = () => toggle(false);
  const draft = () => {
    byId("reply").value = "Terima kasih atas undangannya, " + couple + ". " + byId("answer").value + ". Semoga acaranya lancar!";
    text("status", "");
  };
  byId("answer").onchange = draft;
  draft();
  byId("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(byId("reply").value);
      text("status", "Pesan disalin. Tempel di aplikasi pesan pilihan Anda.");
    } catch {
      byId("reply").select();
      text("status", "Pilih Salin pada perangkat Anda.");
    }
  };
}

if (typeof module !== "undefined") module.exports = { guestName, countdown, calendar };
else render(wedding);
