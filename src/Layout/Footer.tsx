import { Layout } from "antd";
import { TabBar } from 'antd-mobile';
import {
  HandPayCircleOutline,
  HistogramOutline,
  PieOutline,
  UnorderedListOutline,
  UserSetOutline
} from 'antd-mobile-icons';
import { memo } from "react";
import { useHistory, useLocation } from "react-router-dom";
import "./styles.scss";
import { useAppSelector } from "../app/hooks";
import { isCheckPermissonCustom } from "../utils";
const { Footer } = Layout;
const FooterComponent = () => {
  const { userInfo } = useAppSelector((state) => state.auth);
const usernameLogin = userInfo?.username;
  const tabs = [
    {
      key: '/',
      icon: <PieOutline />,
      username: ""
    },
    {
      key: '/measurement',
      icon: <HistogramOutline />,
      username: ""
    },
    {
      key: '/business-report',
      icon: <HandPayCircleOutline />,
      username: usernameLogin
    },
    {
      key: '/human-resources',
      icon: <UserSetOutline />,
      username: usernameLogin
    },
    {
      key: '/setting',
      icon: <UnorderedListOutline />,
      username: usernameLogin
    },
  ]

  const history = useHistory();
  const location = useLocation();
  const { pathname } = location;

  const setRouteActive = (value: string) => {
    history.push(value)
  }

  return <div className="footer-fixed">
    <TabBar activeKey={pathname} onChange={value => setRouteActive(value)}>
      {tabs.map(item => isCheckPermissonCustom(item.username) ? 
        <TabBar.Item key={item.key} icon={item.icon} /> : null
      )}
    </TabBar>
  </div>;
};

export default memo(FooterComponent);
