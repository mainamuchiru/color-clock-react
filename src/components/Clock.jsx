import React from "react";
import { format } from "date-fns";

function Clock() {
  const now = new Date();
  const time = format(now, "HH:mm:ss"); // 24-hour format

  return <h1>{time}</h1>;
}

export default Clock;