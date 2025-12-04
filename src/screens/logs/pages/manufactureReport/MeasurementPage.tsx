import React, { useState, useEffect } from 'react';
// import Sidebar from '../components/Sidebar';
import measurementTable from './measurement'
import { Card } from 'antd';
import MeasurementTable from './MeasurementTable';
import MeasurementForm from './MeasurementForm';
// import ChartModal from '../components/ChartModal';
// import data from '../data/data.json';

const MeasurementPage = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [measurements, setMeasurements] = useState<any[]>([]);
  const [intervalTime, setIntervalTime] = useState(1);
  const [showChartModal, setShowChartModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);


  const handleChartModalClose = () => setShowChartModal(false);
  const handleChartModalShow = () => setShowChartModal(true);
  const handleSaveData = async () => {
    console.log(measurements);
    const headers: any = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    headers.Authorization = 'Bearer vmcmes:vmcmes';
    const requestInit: any = { method: "POST", headers, body: JSON.stringify({}) };
    const body = measurements.map(item => ({
      workOrder: item.work_order ? item.work_order : "frgjk",
      process: item.process ? item.process : "axabc",
      serial: item.serial,
      timesId: item.times_id ? item.times_id : "cvbcvb",
      acVolt: item.ac_volt,
      dcVolt: item.dc_volt,
      dcCurr: item.dc_curr,
      currLimit: item.curr_limit,
      temp: item.temp,
      pfcVer: item.pfc_ver,
      llcVer: item.llc_ver,
      statusCode: item.status_code
    }));
    if (body) {
      requestInit.body = JSON.stringify(body);
    }
    const response = await fetch('https://localhost:44360/api/rectifierlog/addlogs', requestInit);
    const result = await response.json();
  };

  let index = 0;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && intervalTime > 0) {
      interval = setInterval(() => {
        updateMeasurements();
      }, intervalTime * 3000);
    }
    return () => clearInterval(interval);
  }, [isRunning, intervalTime]);

  const updateMeasurements = async () => {
    const headers: any = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    headers.Authorization = 'Bearer vmcmes:vmcmes';
    const requestInit: any = { method: "POST", headers, body: JSON.stringify({}) };
    const response = await fetch('https://localhost:44360/api/rectifierlog/measure', requestInit);
    const result = await response.json();
    index++;
    const dataWithIndex = result.rect.map((item: any, i: any) => ({
      ...item,
      index
    }));
    setMeasurements(dataWithIndex);
    setCurrentIndex(currentIndex + 1);
  };

  const handleIntervalChange = (newInterval: number) => {
    setIntervalTime(newInterval);
  };

  return (
    <Card title={<h3 className="text-xl">THÔNG TIN ĐO LƯỜNG</h3>}>
      <MeasurementForm setIsRunning={setIsRunning} setIntervalTime={handleIntervalChange} />
      <MeasurementTable measurements={measurements} />
    </Card>
  );
};

export default MeasurementPage;
