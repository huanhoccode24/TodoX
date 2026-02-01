export const FilterType = {
  all: "ALL",
  active: "DOING",
  completed: "COMPLETED",
};

export const options = [
  {
    value: "today",
    label: "Today",
  },
  { 
    value: "week",
    label: "This Week",
  },
  {
    value: "month",
    label: "This Month",
  },
  {
    value: "year",
    label: "This Year",
  },
  {
    value: "all",
    label: "All Time",
  }
];


export const visibleTaskLimit = 4;