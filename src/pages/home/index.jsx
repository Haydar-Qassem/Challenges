import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import WorldMap from "../../components/Map/WorldMap";
import MapPaths from "../../components/Map/MapPaths";
import ChallengeNodes from "../../components/Map/ChallengeNodes";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <AppTemplate pageTitle={t("nav.home")} path={PathConstants.HOME}>
      <main>
        <WorldMap>
          <MapPaths />
          <ChallengeNodes />
        </WorldMap>
      </main>
    </AppTemplate>
  );
};

export default HomePage;
