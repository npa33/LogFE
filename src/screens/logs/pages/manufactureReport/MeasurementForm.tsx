import { Form, Card, Row, Col, Select, Input, Button } from 'antd';
import { get } from 'lodash';
import React, { useState } from 'react';
import { useEffectOnce, useAsyncFn } from 'react-use';
import { useAppSelector } from '../../../../app/hooks';
import { getAllModel, getAllProduct, getWoByProductIdRole, getProcessByProductId } from '../../service';

interface MeasurementFormProps {
  setIsRunning: (running: boolean) => void;
  setIntervalTime: (interval: number) => void;
}
const { Option } = Select;
const MeasurementForm: React.FC<MeasurementFormProps> = ({ setIsRunning, setIntervalTime }) => {
  const [isRunning, setRunning] = useState(false);
  const [interval, setInterval] = useState(1);

  const handleStartStop = async () => {
    setRunning(!isRunning);
    setIsRunning(!isRunning);
  };

  const handleIntervalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInterval = parseInt(e.target.value, 10);
    setInterval(newInterval);
    setIntervalTime(newInterval);
  };

  const [form] = Form.useForm();
  const productAday: [] = [];
  const { userInfo } = useAppSelector((state) => state.auth);

  const [dataAction, setDataAction] = useState<any>({
    model: null,
    productId: null,
    woId: null,
    processId: null,
    url: null,
    interval: null,
  });
  const _onFinish = async () => {
    _onSubmitCourse();
  };

  useEffectOnce(() => {
    modelStateFn()
    productStateFn();
    form.setFieldsValue({
      ...dataAction,
    });
  });
  const _onSubmitCourse = async () => {
    const body = {
      productId: dataAction?.productId,
      woId: dataAction?.woId,
      processId: dataAction?.processId,
    } as any;
    // await dispatch(
    //   // getDataFlxChart({ body }) as any
    // );
  };
  const onChangeValue = (valueUp: any, propName: string) => {
    if (propName === "productId") {
      setDataAction({
        ...dataAction,
        productId: valueUp,
        woId: null,
        processId: null
      });
      form.setFieldsValue({
        ...dataAction,
        productId: valueUp,
        woId: null,
        processId: null
      });
    }
    if (propName === "woId") {
      setDataAction({
        ...dataAction,
        woId: valueUp,
      });
    }
    if (propName === "processId") {
      setDataAction({
        ...dataAction,
        processId: valueUp ? valueUp.toString() : valueUp,
      });
    }
    if (propName === "fromDate") {
      setDataAction({
        ...dataAction,
        fromDate: valueUp,
      });
      form.setFieldsValue({
        ...dataAction,
        fromDate: valueUp,
      });
    }
    if (propName === "toDate") {
      setDataAction({
        ...dataAction,
        toDate: valueUp,
      });
      form.setFieldsValue({
        ...dataAction,
        toDate: valueUp,
      });
    }
  };

  const _renderModelOptions = () => {
    const elements: JSX.Element[] = [];
    const models: any[] = get(modelState, "value", []);
    let modelList = [...models];
    modelList.forEach((pr) => {
      elements.push(
        <Option
          name={pr.modelName}
          key={pr.modelValue}
          value={pr.modelId}
        >
          {pr.modelName}
        </Option>
      );
    });
    return elements;
  };

  const _renderProductOptions = () => {
    const elements: JSX.Element[] = [];
    const products: any[] = get(productState, "value", []);
    let productList = [...productAday, ...products];
    productList.forEach((pr) => {
      elements.push(
        <Option
          name={pr.productName}
          key={pr.productValue}
          value={pr.productId}
        >
          {pr.productName}
        </Option>
      );
    });
    return elements;
  };

  const _renderWoOptions = () => {
    const elements: JSX.Element[] = [];
    if (dataAction.productId) {
      const products: any[] = get(woState, "value", []);
      let woList = [...products];
      woList.forEach((wo) => {
        elements.push(
          <Option name={wo.woValue} key={wo.woId} value={wo.woId}>
            {wo.woValue}
          </Option>
        );
      });
    }
    return elements;
  };

  const _renderProcessOptions = () => {
    const elements: JSX.Element[] = [];
    if (dataAction.productId) {
      const process: any[] = get(processState, "value", []);
      let processList = [...process];
      processList.forEach((prs) => {
        elements.push(
          <Option
            name={prs.processValue}
            key={prs.processId}
            value={prs.processId}
          >
            {prs.processValue}
          </Option>
        );
      });
    }
    return elements;
  };

  const selectedProduct = (val: number) => {
    woStateFn(val);
    processStateFn(val);
  };

  const [modelState, modelStateFn] = useAsyncFn(async () => {
    return getAllModel();
  });

  const [productState, productStateFn] = useAsyncFn(async () => {
    return getAllProduct();
  });

  const [woState, woStateFn] = useAsyncFn(async (productId: number) => {
    // return getWoByProductId(productId);
    return getWoByProductIdRole(productId, userInfo?.username);
  });

  const [processState, processStateFn] = useAsyncFn(
    async (productId: number) => {
      return getProcessByProductId(productId);
    }
  );

  return (
    <Card title={<h5 className="text-xl">THÔNG SỐ</h5>}>
      <Form
        className="form-create-currency row"
        form={form}
        layout="vertical"
        onFinish={_onFinish}
      >
        <Row gutter={10} className="m-0">
          <Col lg={12}>
            <Form.Item
              label="Model:"
              name="model"
              rules={[
                {
                  required: false,
                  message: "Vui lòng chọn model",
                },
              ]}
            >
              <Select
                optionFilterProp="name"
                className="w-full"
                onSelect={selectedProduct}
                onChange={(value) => onChangeValue(value, `modelId`)}
                allowClear
                showSearch
              >
                {_renderModelOptions()}
              </Select>
            </Form.Item>
          </Col>
          <Col lg={12}>
            <Form.Item
              label="Sản phẩm:"
              name="productId"
              rules={[
                {
                  required: false,
                  message: "Vui lòng chọn sản phẩm",
                },
              ]}
            >
              <Select
                optionFilterProp="name"
                className="w-full"
                onSelect={selectedProduct}
                onChange={(value) => onChangeValue(value, `productId`)}
                allowClear
                showSearch
              >
                {_renderProductOptions()}
              </Select>
            </Form.Item>
          </Col>
          <Col lg={12}>
            <Form.Item
              label="Công lệnh:"
              name="woId"
              rules={[
                {
                  required: false,
                  message: "Vui lòng chọn công lệnh",
                },
              ]}
            >
              <Select
                className="w-full"
                optionFilterProp="name"
                // value={dataAction.woId}
                onChange={(value) => onChangeValue(value, `woId`)}
                allowClear
                showSearch
              >
                {_renderWoOptions()}
              </Select>
            </Form.Item>
          </Col>
          <Col lg={6}>
            <Form.Item label="From SN">
              <Input
                value={dataAction.deviceName}
                onChange={(e) => onChangeValue(e.target.value, `fromsn`)}
              />
            </Form.Item>
          </Col>
          <Col lg={6}>
            <Form.Item label="To SN">
              <Input
                value={dataAction.deviceName}
                onChange={(e) => onChangeValue(e.target.value, `tosn`)}
              />
            </Form.Item>
          </Col>
          <Col lg={24}>
            <Form.Item
              label="Công đoạn:"
              name="processId"
              rules={[
                {
                  required: false,
                  message: "Vui lòng chọn công đoạn",
                },
              ]}
            >
              <Select
                className="w-full"
                optionFilterProp="name"
                allowClear
                showSearch
                onChange={(value) => onChangeValue(value, `processId`)}
              >
                {_renderProcessOptions()}
              </Select>
            </Form.Item>
          </Col>
          <Col lg={12}>
            <Form.Item
              label="URL"
              name="url"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập URL",
                },
              ]}
            >
              <Input
                value={dataAction.email}
                onChange={(e) => onChangeValue(e.target.value, `email`)}
              />
            </Form.Item>
          </Col>
          <Col lg={12}>
            <Form.Item
              label="Interval (seconds)"
              name="interval"
              rules={[
                {
                  required: true,
                  message: "Thông tin bắt buộc",
                },
              ]}
            >
              <Input
                value={dataAction.email}
                onChange={(e) => onChangeValue(e.target.value, `interval`)}
              />
            </Form.Item>
          </Col>
        </Row>

        <div className="text-center">
          <Button size='large' type="primary" danger={isRunning} onClick={handleStartStop}>
            {isRunning ? 'Dừng' : 'Bắt đầu'}
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default MeasurementForm;
