import configServices from "../../../utils/configServices";

export const getAllModel = async () => {
  const result = await configServices.getService<any>(
    `bi/getAllModel`,
    null,
    null,
    true
  );
  return result;
};

export const getAllProduct = async () => {
  const result = await configServices.getService<any>(
    `BIDailyReject/getAllProduct`,
    null,
    null,
    true
  );
  return result;
};

export const getPrAday = async () => {
  const result = await configServices.getService<any>(
    `bi/getProductAday`,
    null,
    null,
    true
  );
  return result;
};

export const getProductByDay = async (body: {}) => {
  const result = await configServices.postService<any>(
    "productByDay/GetProductADay",
    { ...body }
  );
  return result;
}

export const getQtyADay = async (productId: number, woId: number) => {
  const result = await configServices.postService<any>(
    `productByDay/GetQtyADay`,
    {productId, woId}
  );
  return result;
}

export const getProductByModelId = async (modelId: number) => {
  const result = await configServices.getService<any>(
    `bi/getListProductByModelId?modelId=${modelId}`,
    null,
    null,
    true
  );
  return result;
};

export const getPrBusinessByYear = async (year: string) => {
  const result = await configServices.getService1<any>(
    `api/RPBusiness/${year}`,
    null,
    null,
    true
  );
  return result;
};

export const getQtPrBusinessByYear = async (year: string) => {
  const result = await configServices.getService1<any>(
    `api/RPBusiness/listQuarter/${year}`,
    null,
    null,
    true
  );
  return result;
};

export const getAllPrBusiness = async () => {
  const result = await configServices.getService1<any>(
    `api/RPBusiness`,
    null,
    null,
    true
  );
  return result;
};

export const addDataRpBusiness = async (body: {}) => {
  const result = await configServices.postService1<any>(
    "api/RPBusiness",
    { ...body }
  );
  return result;
}

export const addDataExcelRpBusiness = async (body: {}) => {
  const result = await configServices.postService1<any>(
    "api/RPBusiness/list",
    body 
  );
  return result;
}

export const getHrByYear = async (year: string) => {
  const result = await configServices.getService1<any>(
    `api/hr/${year}`,
    null,
    null,
    true
  );
  return result;
};

export const getQtHrByYear = async (year: string) => {
  const result = await configServices.getService1<any>(
    `api/hr/listQuarter/${year}`,
    null,
    null,
    true
  );
  return result;
};

export const getAllHr = async () => {
  const result = await configServices.getService1<any>(
    `api/hr`,
    null,
    null,
    true
  );
  return result;
};

export const addDataHr = async (body: {}) => {
  const result = await configServices.postService1<any>(
    "api/hr",
    { ...body }
  );
  return result;
}

export const addDataExcelHr = async (body: {}) => {
  const result = await configServices.postService1<any>(
    "api/hr/list",
    body 
  );
  return result;
}

export const getWoByProductId = async (productId: number) => {
  const result = await configServices.getService<any>(
    `bi/getListWoByProductId?productId=${productId}`,
    null,
    null,
    true
  );
  return result;
};

export const getWoByProductIdRole = async (productId: number, username: any) => {
  const result = await configServices.getService<any>(
    `bi/getListWoByProductIdRole?productId=${productId}&username=${username}`,
    null,
    null,
    true
  );
  return result;
};

export const getProcessByProductId = async (productId: number) => {
  const result = await configServices.getService<any>(
    `BIAnalyseErr/getListProcessByProductId?productId=${productId}`,
    null,
    null,
    true
  );
  return result;
};
