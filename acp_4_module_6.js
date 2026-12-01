function showdate() {
  let today = new Date();

  let day = today.getDate();
  let month = today.getMonth() + 1;
  let year = today.getFullYear();
  let dayNumber = today.getDay();

  if (day < 10) {
    day = "0" + day;
  } else {
    day = "" + day;
  }

  if (month < 10) {
    month = "0" + month;
  } else {
    month = "" + month;
  }

  let dayName = "";

  if (dayNumber === 0) {
    dayName = "Sunday";
  } else if (dayNumber === 1) {
    dayName = "Monday";
  } else if (dayNumber === 2) {
    dayName = "Tuesday";
  } else if (dayNumber === 3) {
    dayName = "Wednesday";
  } else if (dayNumber === 4) {
    dayName = "Thursday";
  } else if (dayNumber === 5) {
    dayName = "Friday";
  } else {
    dayName = "Saturday";
  }

  let formattedDate = day + "/" + month + "/" + year + ", " + dayName;
  document.write(formattedDate);
}

showdate();
