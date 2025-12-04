import { Collapse } from "antd";
import { useDispatch } from "react-redux";
import { useAsyncFn, useEffectOnce } from "react-use";
import { useAppSelector } from "../../app/hooks";
// import AacReport from "./AacReport";
import { getDataDashboardChart } from "../logs/slice";
import "./styles.scss";

const DashBoardPage = () => {
  const dispatch = useDispatch();
  const dataReducer = useAppSelector((state) => state.screens.logs);
  const productStateFn = async () => {
    await dispatch(
      getDataDashboardChart({}) as any
    );
  };
  
  useEffectOnce(() => {
    productStateFn();
  });

  return (
    <div className="dashboard-container">
      Dashboard
      {/* <div className="justify-content-between p-3 d-flex mb-3 wrap-ds">
        <h1 className="title text-center">Biểu đồ tổng hợp sản xuất trong ngày</h1>
      </div>
      {
        dataReducer.data[8].resData?.map((val: any, i: any) => {
          return (
            <Collapse size="large" items={[{ key: i, label: `${val.name} (${val.number})` , children: <AacReport productId={val.productId} woId={val.woId} orderQty={val.orderQty} /> }]} />
          )
        })
      } */}
    </div>
  );
};

export default DashBoardPage;
