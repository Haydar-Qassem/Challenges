import { Suspense, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ScrollToTop from "../../helpers/ScrollToTop";

const Layout = () => {
  const { i18n } = useTranslation();
  const lang = i18n?.language || "en";

  useEffect(() => {
    //  something happens
  }, [lang]);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScrollToTop />
      <Outlet />
    </Suspense>
  );
};

export default Layout;
