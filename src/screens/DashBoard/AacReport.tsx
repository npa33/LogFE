// import type { InteractionItem } from 'chart.js';
// import ChartDataLabels from 'chartjs-plugin-datalabels';
// import { useRef, useState } from "react";
// import { Bar, getElementAtEvent } from "react-chartjs-2";
// import { useHistory } from 'react-router-dom';
// import { useAsyncFn, useEffectOnce } from "react-use";
// // import { getProcessByProductId, getQtyADay } from "../bi/service";
// import { setLoadingAction } from '../../app/commonSlice';
// import { useDispatch } from 'react-redux';

const AacReport = (props: any) => {
//   const isMobile = window.innerWidth <= 1024;
//   const { productId, woId, orderQty } = props;
//   const [lastElement, setlastElement] = useState<any>();
//   const history = useHistory();
//   const dispatch = useDispatch();
//   const [data, setData] = useState<any>(
//     {
//       labels: [],
//       datasets: [],
//     }
//   );
//   const chartRef = useRef();
//   const [productState, productStateFn] = useAsyncFn(async () => {
//     dispatch(setLoadingAction(true));
//     // const result = await getQtyADay(productId, woId) as any;
//     const allQtyZero1 = result.every((item: any) => item.qty === 0);
//     dispatch(setLoadingAction(false));
//     if (result && result.length > 0) {
//       setlastElement(result[result.length - 1]);
//       const labels = result?.map(
//         (item: any) => item.name
//       );
//       const datasets = [
//         {
//           label: 'Số lượng',
//           data: result?.map(
//             (item: any) => item.qty
//           ) as any,
//           backgroundColor: '#38A8DE',
//         },
//         {
//           label: 'Lũy kế (T - (T-1))',
//           data: result?.map(
//             (item: any) => item.luyke
//           ) as any,
//           backgroundColor: '#5AC151',
//         },
//         {
//           label: 'Lỗi tồn',
//           data: result?.map(
//             (item: any) => item.loiton
//           ) as any,
//           backgroundColor: 'red',
//         },
//       ];
//       setData({
//         labels: labels,
//         datasets: datasets
//       });
//     }
//   });

//   useEffectOnce(() => {
//     productStateFn();
//   });
//   const options = {
//     indexAxis: 'y' as const,
//     responsive: true,
//     plugins: {
//       datalabels: {
//         // anchor: 'start' as const,
//         color: '#000000',
//         font: {
//           size: isMobile ? 10 : 13,
//           weight: "bold" as "bold"
//         },
//         padding: {
//           left: 5
//         },
//         formatter: (val: number) => {
//           return val
//         }
//       },
//     },
//     scales: {
//       x: {
//         ticks: {
//           display: false,
//           beginAtZero: true,
//         },
//       },
//       y: {
//         ticks: {
//           padding: 5,
//           crossAlign: 'far' as const
//         }
//       }
//     }
//   };

//   const onDoubleClick = (event: any) => {
//     const { current: chart } = chartRef;
//     if (!chart) return;
//     printElementAtEvent(getElementAtEvent(chart, event));
//   };

//   const printElementAtEvent = async (element: InteractionItem[]) => {
//     if (!element.length) return;
//     const { datasetIndex, index } = element[0];
//     var processLabel = data.labels[index];
//     // const result = await getProcessByProductId(productId);
//     var processId = result?.filter((x: any) => x.processName === processLabel)[0]?.processId;
//     var yourData = {
//       productId: productId,
//       woId: woId,
//       processId: processId?.toString(),
//       processLabel: processLabel
//     }
//     history.push({
//       pathname: '/report-detail-flx',
//       state: yourData,
//     });
//   }

//   return (
//     isMobile ? (
//       <div>
//         <p className='text-center mb-1 mt-2'><span className='total-sp'>SL trong ngày: {lastElement?.qty} | SL Lũy kế: {lastElement?.luyke} | SL Lệnh: {orderQty}</span></p>
//         <Bar onDoubleClick={onDoubleClick} ref={chartRef} plugins={[ChartDataLabels]} data={data} options={options} height={800} />
//       </div>
//     ) : (
//       <div>
//         <p className='text-center mb-1'><span className='total-sp'>SL trong ngày: {lastElement?.qty} | SL Lũy kế: {lastElement?.luyke} | SL Lệnh: {orderQty}</span></p>
//         <Bar onDoubleClick={onDoubleClick} ref={chartRef} plugins={[ChartDataLabels]} data={data} options={options} height={"350px"} />
//       </div>
//     )
//   )
}

export default AacReport;