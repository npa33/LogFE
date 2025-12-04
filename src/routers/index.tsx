import { BrowserRouter, Redirect, Route, Switch } from "react-router-dom";
import Layout from "../Layout";
import { useAppSelector } from "../app/hooks";
import DashBoardPage from "../screens/DashBoard";
import Measurement from "../screens/logs/pages/manufactureReport/measurement";
import LoginPage from "../screens/login";
import NotFoundPage from "../screens/notFound";
import MeasurementPage from "../screens/logs/pages/manufactureReport/MeasurementPage";

const PrivateRoute = ({ ...routeProps }: any) => {
  const isAuth = useAppSelector((state: any) => state.auth.userInfo);

  if (isAuth.access_token) {
    const prop =
      // isCheckPermisson(permissionObj, routeProps.permission)
      //   ? 
      { ...routeProps }
    // : 
    // {
    //   ...routeProps,
    //   component: NotFoundPage,
    // };
    return (
      <Layout>
        <Route {...prop} />
      </Layout>
    );
  } else {
    return <Redirect to={{ pathname: "/login" }} />;
  }
};

const Router = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/login" component={LoginPage} />
        <PrivateRoute
          path="/dashboard"
          component={DashBoardPage}
        />
        <PrivateRoute
          module="report"
          path="/measurement"
          component={MeasurementPage}
        />
        {/* <PrivateRoute
          module="report"
          path="/report-detail-flx"
          component={FlxReportDetail}
        />
        <PrivateRoute
          module="business"
          path="/business-report"
          component={BussinessReportManagement}
        />
        <PrivateRoute
          module="hr"
          path="/human-resources"
          component={HumanResources}
        />
        <PrivateRoute
          module="setting"
          // permission={PERMISSION_ENUM.ROLE_CREATE}
          path="/setting"
          component={ManagementPage}
        />
        <PrivateRoute
          module="setting"
          // permission={PERMISSION_ENUM.ROLE_CREATE}
          path="/createChart"
          component={CreateOrUpdateChart}
        />
        <PrivateRoute
          module="setting"
          // permission={PERMISSION_ENUM.ROLE_CREATE}
          path="/updateChart/:id"
          component={CreateOrUpdateChart}
        /> */}
        <PrivateRoute path="/" component={DashBoardPage} />
        <Route path="*" component={NotFoundPage} />
      </Switch>
    </BrowserRouter>
  );
};
export default Router;
