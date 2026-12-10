import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
// import Header from "../header";
// import Footer from "../footer";

const AppTemplate = ({
  pageTitle,
  pageDescription,
  path,
  // header = true,
  // footer = true,
  children,
}) => {
  const location = useLocation();
  const canonicalPath = path || location.pathname || "/";

  const title = pageTitle ? `${pageTitle} | Challenges` : "Challenges";
  const description = pageDescription || "Challenges React Project";

  return (
    <div className="app-shell d-flex flex-column min-vh-100">
      <Helmet>
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalPath} />
      </Helmet>

      {/* {header && <Header />} */}

      <main className="app-main d-flex flex-column">{children}</main>

      {/* {footer && <Footer />} */}
    </div>
  );
};

export default AppTemplate;
