(function () {
    if (!document.getElementById("calendarBody")) return;

    const lang = document.currentScript?.dataset.lang ||
        (location.pathname.startsWith("/en/") ? "en" : "ko");
    const eventTypes = {
        opening: { ko: "개장", en: "Opening", className: "" },
        day: { ko: "주간", en: "Daytime", className: "event-day" },
        evening: { ko: "야간", en: "Evening", className: "event-night" },
        late: { ko: "심야", en: "Late Night", className: "event-late" },
        closing: { ko: "폐장", en: "Closing", className: "" }
    };

    const events = {
        "2026-11-22": ["opening", "day"],
        "2026-11-23": ["day"],
        "2026-11-24": ["day"],
        "2026-11-25": ["day"],
        "2026-11-26": ["day"],
        "2026-11-27": ["day"],
        "2026-11-28": ["day"],
        "2026-11-29": ["day"],
        "2026-11-30": ["day"],
        "2026-12-01": ["day"],
        "2026-12-02": ["day"],
        "2026-12-03": ["day"],
        "2026-12-04": ["day", "evening"],
        "2026-12-05": ["day", "evening"],
        "2026-12-06": ["day"],
        "2026-12-07": ["day"],
        "2026-12-08": ["day"],
        "2026-12-09": ["day"],
        "2026-12-10": ["day"],
        "2026-12-11": ["day", "evening"],
        "2026-12-12": ["day", "evening"],
        "2026-12-13": ["day", "evening"],
        "2026-12-14": ["day", "evening"],
        "2026-12-15": ["day", "evening"],
        "2026-12-16": ["day", "evening"],
        "2026-12-17": ["day", "evening"],
        "2026-12-18": ["day", "evening"],
        "2026-12-19": ["day", "evening"],
        "2026-12-20": ["day", "evening"],
        "2026-12-21": ["day", "evening"],
        "2026-12-22": ["day", "evening"],
        "2026-12-23": ["day", "evening"],
        "2026-12-24": ["day", "evening"],
        "2026-12-25": ["day", "evening", "late"],
        "2026-12-26": ["day", "evening", "late"],
        "2026-12-27": ["day", "evening"],
        "2026-12-28": ["day", "evening"],
        "2026-12-29": ["day", "evening"],
        "2026-12-30": ["day", "evening"],
        "2026-12-31": ["day", "evening"],
        "2027-01-01": ["day", "evening", "late"],
        "2027-01-02": ["day", "evening", "late"],
        "2027-01-03": ["day", "evening"],
        "2027-01-04": ["day", "evening"],
        "2027-01-05": ["day", "evening"],
        "2027-01-06": ["day", "evening"],
        "2027-01-07": ["day", "evening"],
        "2027-01-08": ["day", "evening", "late"],
        "2027-01-09": ["day", "evening", "late"],
        "2027-01-10": ["day", "evening"],
        "2027-01-11": ["day", "evening"],
        "2027-01-12": ["day", "evening"],
        "2027-01-13": ["day", "evening"],
        "2027-01-14": ["day", "evening"],
        "2027-01-15": ["day", "evening", "late"],
        "2027-01-16": ["day", "evening", "late"],
        "2027-01-17": ["day", "evening"],
        "2027-01-18": ["day", "evening"],
        "2027-01-19": ["day", "evening"],
        "2027-01-20": ["day", "evening"],
        "2027-01-21": ["day", "evening"],
        "2027-01-22": ["day", "evening", "late"],
        "2027-01-23": ["day", "evening", "late"],
        "2027-01-24": ["day", "evening"],
        "2027-01-25": ["day", "evening"],
        "2027-01-26": ["day", "evening"],
        "2027-01-27": ["day", "evening"],
        "2027-01-28": ["day", "evening"],
        "2027-01-29": ["day", "evening", "late"],
        "2027-01-30": ["day", "evening", "late"],
        "2027-01-31": ["day", "evening"],
        "2027-02-01": ["day", "evening"],
        "2027-02-02": ["day", "evening"],
        "2027-02-03": ["day", "evening"],
        "2027-02-04": ["day", "evening"],
        "2027-02-05": ["day", "evening", "late"],
        "2027-02-06": ["day", "evening", "late"],
        "2027-02-07": ["day", "evening"],
        "2027-02-08": ["day", "evening"],
        "2027-02-09": ["day", "evening"],
        "2027-02-10": ["day", "evening"],
        "2027-02-11": ["day", "evening"],
        "2027-02-12": ["day", "evening", "late"],
        "2027-02-13": ["day", "evening", "late"],
        "2027-02-14": ["day", "evening"],
        "2027-02-15": ["day", "evening"],
        "2027-02-16": ["day", "evening"],
        "2027-02-17": ["day", "evening"],
        "2027-02-18": ["day", "evening"],
        "2027-02-19": ["day", "evening", "late"],
        "2027-02-20": ["day", "evening", "late"],
        "2027-02-21": ["day", "evening"],
        "2027-02-22": ["day", "evening"],
        "2027-02-23": ["day", "evening"],
        "2027-02-24": ["day", "evening"],
        "2027-02-25": ["day", "evening"],
        "2027-02-26": ["day", "evening"],
        "2027-02-27": ["day", "evening"],
        "2027-02-28": ["day", "evening"],
        "2027-03-01": ["day"],
        "2027-03-02": ["day"],
        "2027-03-03": ["day"],
        "2027-03-04": ["day"],
        "2027-03-05": ["day"],
        "2027-03-06": ["day"],
        "2027-03-07": ["day"],
        "2027-03-08": ["day"],
        "2027-03-09": ["day"],
        "2027-03-10": ["day"],
        "2027-03-11": ["day"],
        "2027-03-12": ["day"],
        "2027-03-13": ["day"],
        "2027-03-14": ["day", "closing"]
    };

    let today = new Date();
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth();

    function hasSchedule(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const monthPrefix = `${year}-${month}-`;

        return Object.keys(events).some(key =>
            key.startsWith(monthPrefix) && events[key].length > 0
        );
    }

    function loadCalendar(year, month) {
        const body = document.getElementById("calendarBody");
        const title = document.getElementById("calendarTitle");

        title.textContent = `${year}.${String(month + 1).padStart(2, '0')}`;

        document.getElementById("prevBtn").style.visibility =
            hasSchedule(new Date(year, month - 1, 1)) ? "" : "hidden";
        document.getElementById("nextBtn").style.visibility =
            hasSchedule(new Date(year, month + 1, 1)) ? "" : "hidden";

        body.innerHTML = "";

        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();

        const prevLastDate = new Date(year, month, 0).getDate();

        let row = document.createElement("tr");

        for (let i = 0; i < firstDay; i++) {
            const cell = document.createElement("td");
            cell.classList.add("disabled");

            const dateNum = prevLastDate - firstDay + i + 1;

            const weekday = i;
            const color = weekday === 0 ? "#f7441b" : weekday === 6 ? "#0079c3" : "#222";

            cell.innerHTML = `<strong style="color:${color}">${dateNum}</strong>`;
            row.appendChild(cell);
        }

        for (let date = 1; date <= lastDate; date++) {
            const cell = document.createElement("td");

            const weekday = (firstDay + date - 1) % 7;
            const color = weekday === 0 ? "#f7441b" : weekday === 6 ? "#0079c3" : "#222";

            cell.innerHTML = `<strong style="color:${color}">${date}</strong><ul class="schedule"></ul>`;

            const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

            if (
                year === today.getFullYear() &&
                month === today.getMonth() &&
                date === today.getDate()
            ) {
                cell.classList.add("today-cell");
            }

            if (events[key]) {
                const ul = cell.querySelector("ul");

                events[key].forEach(eventKey => {
                    const event = eventTypes[eventKey];
                    const label = event[lang] || event.ko;
                    ul.innerHTML += `<li class="event-item ${event.className}">${label}</li>`;
                });
            }

            row.appendChild(cell);

            if ((firstDay + date) % 7 === 0) {
                body.appendChild(row);
                row = document.createElement("tr");
            }
        }

        const filled = firstDay + lastDate;
        const nextDayCount = 7 - (filled % 7 === 0 ? 7 : filled % 7);

        for (let i = 1; i <= nextDayCount; i++) {
            const cell = document.createElement("td");
            cell.classList.add("disabled");

            const weekday = (filled + i - 1) % 7;
            const color = weekday === 0 ? "#f7441b" : weekday === 6 ? "#0079c3" : "#222";

            cell.innerHTML = `<strong style="color:${color}">${i}</strong>`;
            row.appendChild(cell);
        }

        body.appendChild(row);
    }

    document.addEventListener("click", function (e) {
        const prevBtn = e.target.closest("#prevBtn");
        const nextBtn = e.target.closest("#nextBtn");

        if (!prevBtn && !nextBtn) return;

        e.preventDefault();

        const offset = prevBtn ? -1 : 1;
        const targetDate = new Date(currentYear, currentMonth + offset, 1);
        if (!hasSchedule(targetDate)) return;

        currentYear = targetDate.getFullYear();
        currentMonth = targetDate.getMonth();
        loadCalendar(currentYear, currentMonth);
    });

    loadCalendar(currentYear, currentMonth);

    const style = document.createElement("style");
    style.textContent = `
    .calendar-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .calendar-header {
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        margin-bottom: 12px;
    }

    .calendar-header button {
        background: none;
        border: none;
        font-size: 26px;
        cursor: pointer;
        padding: 4px 8px;
        color: #222;
        ;
    }

    .calendar-header h2 {
        margin: 0;
        font-size: 24px;
        color: #222;
        font-weight: 500;
    }

    table.calendar {
        width: 100%;
        border-collapse: collapse;
        text-align: center;
        table-layout: fixed;
    }

    table.calendar td {
        height: 160px;
        vertical-align: top;
        padding: 6px;
        font-size: 14px;
    }

    .calendar td.today-cell {
        background: #f2f8fc !important;
    }

    table.calendar td strong {
        display: block;
        margin-right: 6px;
        text-align: right;
    }

    table.calendar td ul {
        text-align: left;
    }

    table.calendar td ul li {
        color: #222;
        font-size: 16px;
        margin-left: 6px;
        line-height: 1.6;
        border-radius: 10px;
    }

    .schedule {
        padding-left: 0;
    }

    .schedule li:before {
        content: '';
        display: inline-block;
        width: 16px;
        height: 16px;
        border-radius: 10px;
        margin-right: 7px;
        vertical-align: middle;
        background: #aaa;
        position: relative;
        top: -2px;
    }

    .schedule li.event-day:before {
        background: #bfddf0;
    }

    .schedule li.event-night:before {
        background: #0079c3;
    }

    .schedule li.event-late:before {
        background: #001b72;
    }

    .calendar td.disabled {
        color: #bbb;
        opacity: 0.5;
    }

    .calendar td.disabled strong {
        color: #bbb;
    }

    .calendar td.disabled ul {
        display: none;
    }

    .schedule {
        display: block;
    }

    @media (max-width: 768px) {
        .calendar-header h2 {
            font-size: 18px;
        }

        table.calendar th {
            font-size: 12px;
            padding: 6px 0;
        }

        table.calendar td {
            height: 65px;
            padding: 4px;
            font-size: 11px;
        }

        table.calendar td ul li {
            font-size: 10px;
        }

        .calendar-header button {
            font-size: 22px;
        }

        .schedule li:before {
            width: 10px;
            height: 10px;
            margin-right: 2px;
            top: -1px;
        }
    }
`;
    document.head.appendChild(style);
}());