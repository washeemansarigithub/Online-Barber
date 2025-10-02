import { Col, Row } from "antd";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Barber from "../components/Barber";
import Layout from "../components/Layout";
import { hideLoading, showLoading } from "../redux/alertsSlice";
function Home() {
  const [barbers, setBarbers] = useState([]);
  const dispatch = useDispatch();
  const getData = async () => {
    try {
      dispatch(showLoading())
      const response = await axios.get("/api/user/get-all-approved-barbers", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      dispatch(hideLoading())
      if (response.data.success) {
        setBarbers(response.data.data);
      }
    } catch (error) {
      dispatch(hideLoading())
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <Layout>
      <Row gutter={20}>
        {barbers.map((barber) => (
          <Col span={8} xs={24} sm={24} lg={8}>
            <Barber barber={barber} />
          </Col>
        ))}
      </Row>
    </Layout>
  );
}

export default Home;
