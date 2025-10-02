import React from "react";
import { useNavigate } from "react-router-dom";

function Barber({ barber }) {
  const navigate = useNavigate();
  return (
    <div
      className="card p-2 cursor-pointer"
      onClick={() => navigate(`/book-appointment/${barber._id}`)}
    >
      <h1 className="card-title">
        {barber.firstName} {barber.lastName}
      </h1>
      <hr />
      <p>
        <b>Phone Number : </b>
        {barber.phoneNumber}
      </p>
      <p>
        <b>Address : </b>
        {barber.address}
      </p>
      <p>
        <b>Fee per Visit : </b>
        {barber.feePerCunsultation}
      </p>
      <p>
        <b>Timings : </b>
        {barber.timings[0]} - {barber.timings[1]}
      </p>
    </div>
  );
}

export default Barber;
