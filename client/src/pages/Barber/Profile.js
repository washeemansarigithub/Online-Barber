import axios from "axios";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import BarberForm from "../../components/BarberForm";
import Layout from "../../components/Layout";
import { hideLoading, showLoading } from "../../redux/alertsSlice";

function Profile() {
  const { user } = useSelector((state) => state.user);
  const params = useParams();
  const [barber, setBarber] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      dispatch(showLoading());
      const response = await axios.post(
        "/api/barber/update-barber-profile",
        {
          ...values,
          userId: user?._id, // Check if user exists
          timings: [
            moment(values.timings[0]).format("HH:mm"),
            moment(values.timings[1]).format("HH:mm"),
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      toast.error("Something went wrong while updating the profile.");
    }
  };

  const getBarberData = async () => {
    try {
      dispatch(showLoading());
      const response = await axios.post(
        "/api/barber/get-barber-info-by-user-id",
        {
          userId: params.userId,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      dispatch(hideLoading());
      if (response.data.success) {
        setBarber(response.data.data);
      } else {
        toast.error("Failed to fetch barber data.");
      }
    } catch (error) {
      console.log(error);
      dispatch(hideLoading());
      toast.error("Something went wrong while fetching the data.");
    }
  };

  useEffect(() => {
    if (params.userId) {
      getBarberData();
    }
  }, [params.userId]);

  return (
    <Layout>
      <h1 className="page-title">Barber Profile</h1>
      <hr />
      {barber && <BarberForm onFinish={onFinish} initialValues={barber} />}
    </Layout>
  );
}

export default Profile;
