import * as antIc from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Layout, Menu } from "antd";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { withRouter } from "react-router";
import { NavLink } from "react-router-dom";
import { useEffectOnce } from "react-use";
import { useAppSelector } from "../app/hooks";
import LogoVietTel from "../assets/img/logo/logo_viettel_manufacturing.png";
import { isCheckPermisson } from "../utils";
import { PERMISSION_ENUM } from "../utils/permisson.enum";
import { ISider } from "./propsState";
import "./styles.scss";

const { Sider } = Layout;
const { SubMenu } = Menu;
type MenuItem = Required<MenuProps>["items"][number];
// router menu
const SiderBarComponent = (props: ISider) => {
  const dispatch = useDispatch();
  const [defaultOpenKeys] = useState([props.location.pathname || "/post"]);
  const [selectedkey, setSelectedKey] = useState([
    props.location.pathname || "/post",
  ]);

  useEffectOnce(() => {
    // getRole();
  });
  const { userInfo } = useAppSelector((state) => state.auth);
  const usernameLogin: any = userInfo?.username;

  useEffect(() => {
    // let sKey = props.location.pathname;
    // let dOkey = "";
    // const sGroup = _.findLast(
    //   subs,
    //   (sub) => sub.pathname === props.location.pathname
    // );
    // if (sGroup) {
    //   sKey = sGroup.key;
    //   dOkey = sGroup.sub;
    // }
    // setDefaultOpenKeys(dOkey);
    // setSelectedKey(sKey);
  }, [props.location.pathname]);

  const onClick: MenuProps["onClick"] = (e) => {
    setSelectedKey([e.key]);
  };

  type MenuItem = Required<MenuProps>["items"][number];
  function getItem(
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    permission?: PERMISSION_ENUM | PERMISSION_ENUM[],
    children?: MenuItem[],
    type?: "group",
    username?: any
  ): MenuItem {
    return isCheckPermisson(null, permission, username)
      ? ({
        key,
        icon,
        children,
        label,
        type,
        username
      } as MenuItem)
      : null;
  }
  const items: MenuItem[] = [
    getItem(
      <NavLink to="/">
        <span>Trang chủ</span>
      </NavLink>,
      "dashboard",
      <antIc.DashboardOutlined style={{ color: "orange" }} />
    ),
    getItem(
      <NavLink to="/measurement">
        <span>Tủ nguồn</span>
      </NavLink>,
      "report",
      <antIc.ProjectOutlined  style={{ color: "#ff4b2b" }} />,
    ),
    // getItem(
    //   <NavLink to="/business-report">
    //     <span>Báo cáo kinh doanh</span>
    //   </NavLink>,
    //   "business",
    //   <antIc.AreaChartOutlined style={{ color: "#fe7b2b" }} />,
    //   undefined,
    //   undefined,
    //   undefined,
    //   usernameLogin,
    // ),
    // getItem(
    //   <NavLink to="/human-resources">
    //     <span>Tổ chức lao động</span>
    //   </NavLink>,
    //   "human resources",
    //   <antIc.UsergroupAddOutlined   style={{ color: "#ff4b2b" }} />,
    //   undefined,
    //   undefined,
    //   undefined,
    //   usernameLogin,
    // ),
    // getItem(
    //   <NavLink to="/setting">
    //     <span>Cấu hình</span>
    //   </NavLink>,
    //   "setting",
    //   <antIc.GoldOutlined  style={{ color: "#ff4b2b" }} />,
    //   undefined,
    //   undefined,
    //   undefined,
    //   usernameLogin,
    // ),
  ];

  return (
    <Sider
      className="h-screen overflow-auto scrollbar"
      theme="light"
      trigger={null}
      collapsible
      collapsed={props.collapsed}
      breakpoint="lg"
      style={{
        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
      }}
    >
      <div className="logo p-4">
        <img key="logo" about="logo" src={LogoVietTel} className="p-1" />
        {/* <Logo /> */}
      </div>
      <Menu
        theme="light"
        mode="inline"
        onClick={onClick}
        selectedKeys={selectedkey}
        defaultOpenKeys={defaultOpenKeys}
        className="mt-2"
        items={items}
      // className="position-fixed"
      />
    </Sider>
  );
};

export default withRouter(SiderBarComponent);
