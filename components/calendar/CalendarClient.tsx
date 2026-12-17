"use client";

import { calendarEvents, months, shortDays } from "@/constants";
import { useEffect, useState } from "react";

const CalendarClient = () => {
  const todayDate = new Date();
  const today = {
    year: todayDate.getFullYear(),
    month: todayDate.getMonth(),
    day: todayDate.getDate()
  };

  const [currentView, setCurrentView] = useState({
    year: today.year,
    month: today.month
  });

  const { year: selectedYear, month: selectedMonth } = currentView;
  const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(selectedYear, selectedMonth, 1).getDay();
  const totalCells = firstDayOfWeek + daysInMonth;
  const trailingCells = (7 - (totalCells % 7)) % 7;

  const initialDay = selectedYear === today.year && selectedMonth === today.month ? today.day : 1;
  const [selectedDay, setSelectedDay] = useState<number>(initialDay);

  useEffect(() => {
    const isCurrentMonth = selectedYear === today.year && selectedMonth === today.month;
    setSelectedDay((prev) => {
      if (isCurrentMonth && prev <= daysInMonth) return prev;
      if (isCurrentMonth) return today.day;
      return Math.min(prev, daysInMonth) || 1;
    });
  }, [selectedYear, selectedMonth, daysInMonth, today.year, today.month, today.day]);

  const selectedMonthEvents = calendarEvents[selectedMonth] ?? {};
  const eventList = Object.entries(selectedMonthEvents).map(([day, title]) => ({
    day: Number(day),
    title
  }));

  const selectedDayEvent = selectedMonthEvents[selectedDay];
  const isSelectedToday = selectedYear === today.year && selectedMonth === today.month && selectedDay === today.day;

  const formattedSelectedDate = new Date(selectedYear, selectedMonth, selectedDay).toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const handleGoToToday = () => {
    setCurrentView({ year: today.year, month: today.month });
    setSelectedDay(today.day);
  };

  const handlePrevMonth = () =>
    setCurrentView((prev) =>
      prev.month === 0 ? { year: prev.year - 1, month: 11 } : { ...prev, month: prev.month - 1 }
    );

  const handleNextMonth = () =>
    setCurrentView((prev) =>
      prev.month === 11 ? { year: prev.year + 1, month: 0 } : { ...prev, month: prev.month + 1 }
    );

  return (
    <div className="bg-card text-card-foreground p-2 md:p-6 rounded-xl border border-border shadow-sm">
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold tracking-tight">
          {months[selectedMonth]} {selectedYear}
        </h2>
        <div className="flex items-center justify-between gap-2 px-4 md:px-0">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Previous month"
            className="px-3 py-1.5 border border-border rounded-lg bg-card hover:bg-muted/50 transition-colors font-semibold">
            ‹
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="px-3 py-1.5 border border-border rounded-lg bg-card hover:bg-muted/50 transition-colors font-semibold">
            ›
          </button>
          <button
            type="button"
            onClick={handleGoToToday}
            className="px-3 py-1.5 border border-border rounded-lg bg-card hover:bg-muted/50 font-medium transition-colors">
            Today
          </button>
          <select
            value={selectedMonth}
            onChange={(e) =>
              setCurrentView((prev) => ({
                ...prev,
                month: Number(e.target.value)
              }))
            }
            className="px-3 py-1.5 border border-border rounded-lg bg-card text-card-foreground hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary transition-colors cursor-pointer">
            {months.map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 text-sm font-semibold text-muted-foreground border-b border-border mb-2">
        {shortDays.map((day) => (
          <div key={day} className="text-center py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-border border border-border rounded-lg overflow-hidden text-sm">
        {/* Leading empty cells */}
        {Array.from({ length: firstDayOfWeek }).map((_, index) => (
          <div key={`pad-start-${index}`} className="min-h-[44px] md:min-h-[90px] p-2 bg-muted/30 cursor-default" />
        ))}

        {/* Month Days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const dayNumber = index + 1;
          const isToday = selectedYear === today.year && selectedMonth === today.month && dayNumber === today.day;
          const isSelected = dayNumber === selectedDay;
          const eventTitle = selectedMonthEvents[dayNumber];

          return (
            <button
              type="button"
              key={dayNumber}
              onClick={() => setSelectedDay(dayNumber)}
              aria-pressed={isSelected}
              className={`min-h-[44px] md:min-h-[90px] p-2 relative cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isSelected
                  ? "bg-primary/20 ring-1 md:ring-2 ring-inset ring-primary font-bold"
                  : "bg-card hover:bg-muted/40"
              }`}>
              <span>{dayNumber}</span>
              {isToday && (
                <span className="absolute bottom-1 md:bottom-4 left-1 md:left-4 w-1 h-1 md:w-2 md:h-2 rounded-full bg-primary shrink-0" />
              )}
              {Boolean(eventTitle) && (
                <span className="absolute top-1 md:top-4 right-1 md:right-4 w-1 h-1 md:w-2 md:h-2 rounded-full bg-secondary shrink-0" />
              )}
            </button>
          );
        })}

        {/* Trailing empty cells */}
        {Array.from({ length: trailingCells }).map((_, index) => (
          <div key={`pad-end-${index}`} className="min-h-[44px] md:min-h-[90px] p-2 bg-muted/30 cursor-default" />
        ))}
      </div>

      {/* Selected Day Detail View */}
      <div className="mt-4 md:my-8 rounded-md border border-border bg-muted/20 p-2 md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm md:text-base font-semibold">{formattedSelectedDate}</h3>
          {isSelectedToday && (
            <span className="text-xs font-medium px-2 py-1 rounded-md bg-primary/15 text-primary">Today</span>
          )}
        </div>
        <div className="mt-2 text-sm">
          {selectedDayEvent ? (
            <div className="flex items-center gap-2">
              <span className="font-medium">{selectedDayEvent}</span>
            </div>
          ) : (
            <p className="text-muted-foreground">No events scheduled for this day.</p>
          )}
        </div>
      </div>

      <section className="hidden md:block">
        <h3 className="text-sm font-semibold text-muted-foreground mb-2 md:mb-4">{months[selectedMonth]} Events</h3>
        {eventList.length > 0 ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            {eventList.map(({ day, title }) => {
              const isEventDaySelected = day === selectedDay;
              return (
                <li key={`${selectedMonth}-${day}`}>
                  <button
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`w-full p-2.5 border rounded-lg text-left font-medium flex items-center gap-2 transition-colors cursor-pointer ${
                      isEventDaySelected
                        ? "border-primary bg-primary/15 text-foreground"
                        : "border-border bg-secondary/10 hover:bg-secondary/20 text-card-foreground"
                    }`}>
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold shrink-0">
                      {day}
                    </span>
                    <span className="truncate">{title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No special events listed for this month.</p>
        )}
      </section>
    </div>
  );
};

export default CalendarClient;
