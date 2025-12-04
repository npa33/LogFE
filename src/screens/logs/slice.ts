import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { setLoadingAction } from "../../app/commonSlice";
import { trimParam } from "../../utils";
import { ReportTypeEnum } from "../../utils/enum";
import { addDataExcelHr, addDataExcelRpBusiness, addDataHr, addDataRpBusiness, getAllHr, getAllPrBusiness, getPrAday, getProductByDay, getQtyADay } from "./service";

const initialState: any = {
  productAday: [],
  data: [
    {
      id: "1",
      reportName: "Theo dõi sản lượng lệnh",
      reportCode: "POR",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/por",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "2",
      reportName: "Tỉ lệ chất lượng và tồn sửa chữa",
      reportCode: "QRR",
      chartType: "line",
      type: ["line"],
      param: "",
      api: "/bi/qrr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "3",
      reportName: "Tỉ lệ lỗi hàng ngày và luỹ kế",
      reportCode: "DRR",
      chartType: "line",
      type: ["line"],
      param: "",
      api: "/bi/drr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "4",
      reportName: "Nguyên nhân và chi tiết lỗi",
      reportCode: "AER",
      chartType: "pie",
      type: ["pie"],
      param: "",
      api: "/bi/aer",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "5",
      reportName: "Pareto phát sinh lỗi tại công đoạn",
      reportCode: "PRTR",
      chartType: "linebar",
      type: ["linebar"],
      param: "",
      api: "/bi/prtr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "6",
      reportName: "Tỷ lệ lỗi theo công đoạn hàng ngày",
      reportCode: "BER",
      chartType: "line",
      type: ["line"],
      param: "",
      api: "/bi/ber",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "7",
      reportName: "Tỷ lệ lỗi theo công đoạn theo thời gian",
      reportCode: "ERPTR",
      chartType: "linebar",
      type: ["linebar"],
      param: "",
      api: "/bi/erptr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "8",
      reportName: "Tỷ lệ thông lượng",
      reportCode: "FLXR",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/flxr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "9",
      reportName: "Dashboard sản xuất",
      reportCode: "DSHM",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/dshm",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      resDataDetail: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "10",
      reportName: "Doanh thu - lợi nhuận",
      reportCode: "RVCS",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/rvcs",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.BUSSINESS  
    },
    {
      id: "11",
      reportName: "Tài sản - nguồn vốn",
      reportCode: "CPAS",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/cpas",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.BUSSINESS  
    },
    {
      id: "12",
      reportName: "Công nợ - hàng tồn kho",
      reportCode: "DBIV",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/dbiv",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.BUSSINESS  
    },
    {
      id: "13",
      reportName: "Báo cáo hoạt động SXKD",
      reportCode: "RPAB",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/rpab",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.BUSSINESS  
    },
    {
      id: "14",
      reportName: "Chi tiết thông lượng",
      reportCode: "FLXRDT",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/flxrdt",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
    {
      id: "15",
      reportName: "Tổ chức lao động",
      reportCode: "HR",
      chartType: "bar",
      type: ["bar"],
      param: "",
      api: "/bi/hr",
      realTimeOption: [5, 10, 30, 60, 120],
      resData: [],
      module: ReportTypeEnum.MANUFACTURING
    },
  ]
};

export const changeChartTypeAction = createAsyncThunk(
  "chart-type-action",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setChartTypeAction(filter));
    } catch (error) {
      // thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const getDetailChartAction = createAsyncThunk(
  "get-chart-detail-action",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setChartTypeAction(filter));
    } catch (error) {
      // thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const addChartTypeAction = createAsyncThunk(
  "add-chart-type-action",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setAddChartTypeAction(filter));
    } catch (error) {
      // thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const updateChartTypeAction = createAsyncThunk(
  "update-chart-type-action",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setUpdateChartTypeAction(filter));
    } catch (error) {
      // thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const removeChartTypeAction = createAsyncThunk(
  "remove-chart-type-action",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setRemoveChartTypeAction(filter));
    } catch (error) {
      // thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const getDataDashboardChart = createAsyncThunk(
  "get-data-dashboard-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await getProductByDay({});
      thunkAPI.dispatch(setDataDashboard(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const getDataBusinessChart = createAsyncThunk(
  "get-data-Business-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await getAllPrBusiness();
      thunkAPI.dispatch(setDataRpBusinesss(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const createDataBusinessChart = createAsyncThunk(
  "create-data-Business-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await addDataRpBusiness(filter?.body);
      // thunkAPI.dispatch(setDataRpBusinesss(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const createDataExcelBusinessChart = createAsyncThunk(
  "create-data-excal-Business-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      await addDataExcelRpBusiness(filter?.jsonData);
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const getDataHrChart = createAsyncThunk(
  "get-data-Hr-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await getAllHr();
      thunkAPI.dispatch(setDataRpHr(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const createDataHrChart = createAsyncThunk(
  "create-data-Hr-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await addDataHr(filter?.body);
      // thunkAPI.dispatch(setDataRpHrs(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const createDataExcelHrChart = createAsyncThunk(
  "create-data-excal-Hr-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      await addDataExcelHr(filter?.jsonData);
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const getDataDetailDashboardChart = createAsyncThunk(
  "get-data-dashboard-chart",
  async (filter: any, thunkAPI) => {
    try {
      thunkAPI.dispatch(setLoadingAction(true));
      const response: any = await getQtyADay(filter, 0);
      thunkAPI.dispatch(setDataDetailDashboard(response));
      thunkAPI.dispatch(setLoadingAction(false));
    } catch (error) {
      thunkAPI.dispatch(setLoadingAction(false));
    }
  }
);

export const biSlice = createSlice({
  name: "list-chart",
  initialState,
  reducers: {
    setListTypeChart: (state: any, action: PayloadAction<any>) => {
      state.data[0].type = action.payload;
    },
    setChartTypeAction: (state: any, action: PayloadAction<any>) => {
      state?.data?.map((val: any) => {
        if (val?.reportCode === action?.payload?.index?.code) {
          val.chartType = action?.payload?.value
        }
      });
    },
    setAddChartTypeAction: (state: any, action: PayloadAction<any>) => {
      state.data = [...state.data, action?.payload?.body]
    },
    setDataQr: (state: any, action: PayloadAction<any>) => {
      state.data[1].resData = action?.payload?.resultDay;
    },
    setDataWo: (state: any, action: PayloadAction<any>) => {
      state.data[0].resData = action?.payload;
    },
    setPraDay: (state: any, action: PayloadAction<any>) => {
      state.productAday = action?.payload;
    },
    setDataDr: (state: any, action: PayloadAction<any>) => {
      state.data[2].resData = action?.payload?.resultContdition;
    },
    setDataAe: (state: any, action: PayloadAction<any>) => {
      state.data[3].resData = action?.payload;
    },
    setDataPrt: (state: any, action: PayloadAction<any>) => {
      state.data[4].resData = action?.payload;
    },
    setDataBer: (state: any, action: PayloadAction<any>) => {
      state.data[5].resData = action?.payload;
    },
    setDataErptr: (state: any, action: PayloadAction<any>) => {
      state.data[6].resData = action?.payload;
    },
    setDataDashboard: (state: any, action: PayloadAction<any>) => {
      state.data[8].resData = action?.payload;
    },
    setDataDetailDashboard: (state: any, action: PayloadAction<any>) => {
      state.data[8].resDataDetail = action?.payload;
    },
    setDataRpBusinesss: (state: any, action: PayloadAction<any>) => {
      state.data[9].resData = action?.payload;
    },
    setDataFlx: (state: any, action: PayloadAction<any>) => {
      state.data[7].resData = action?.payload;
    },
    setDataFlxDetail: (state: any, action: PayloadAction<any>) => {
      state.data[13].resData = action?.payload;
    },
    setDataRpHr: (state: any, action: PayloadAction<any>) => {
      state.data[14].resData = action?.payload;
    },
    setUpdateChartTypeAction: (state: any, action: PayloadAction<any>) => {
      state?.data?.map((val: any) => {
        if (val?.reportCode === action?.payload?.id) {
          val.chartType = action?.payload?.chartType;
          val.api = action?.payload?.api;
          val.param = action?.payload?.param;
          val.reportName = action?.payload?.reportName;
          val.type = action?.payload?.type;
          val.reportCode = action?.payload?.reportCode;
        }
      });
    },
    setRemoveChartTypeAction: (state: any, action: PayloadAction<any>) => {
      state.data = state?.data.filter((item: any) => item.reportCode !== action?.payload?.reportCode)
    },
  },
});

export const {
  setListTypeChart,
  setChartTypeAction,
  setAddChartTypeAction,
  setDataWo,
  setDataQr,
  setDataAe,
  setDataDr,
  setDataPrt,
  setDataFlx,
  setDataFlxDetail,
  setDataBer,
  setDataErptr,
  setDataDashboard,
  setDataDetailDashboard,
  setUpdateChartTypeAction,
  setRemoveChartTypeAction,
  setDataRpBusinesss,
  setDataRpHr,
  setPraDay
} = biSlice.actions;

export default biSlice.reducer;