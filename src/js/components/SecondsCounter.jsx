import React, { useState, useEffect } from "react";

const SecondsCounter = (props) => {
  return (
    <div className="bg-dark text-white d-flex align-items-center px-4 py-3 rounded">
      <i className="fa fa-clock me-3 fs-3"></i>
      <span className="fs-3">{props.seconds}</span>
    </div>
  );
};
export default SecondsCounter;
