import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import MainLoader from "../../components/main-loader";
import PathConstants from "../../routes/pathConstants";
import { PageWrapper } from "./styles";
import { getProfile } from "../../services/profile/profile.service";

const toViewModel = (data) => ({
  id: data?.id,
  fullName: `${data?.firstName || ""} ${data?.lastName || ""}`.trim(),
  email: data?.email || "",
  phone: data?.phone?.trim() || "",
  location: data?.location?.trim() || "",
  bio: data?.bio?.trim() || "",
});

const ProfilePage = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();
  const lang = i18n?.language || "en";

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileAndOrders = async () => {
      setLoading(true);
      const res = await getProfile();
      if (res?.status === 200 && res.data) {
        const vm = toViewModel(res.data);
        setProfile(vm);
      } else {
        // navigate(PathConstants.LOGIN);
      }
      setLoading(false);
    };
    fetchProfileAndOrders();
  }, [navigate]);

  console.log(profile);

  return (
    <AppTemplate pageTitle={t("nav.profile")} path={PathConstants.PROFILE}>
      <PageWrapper>
        {loading || !profile ? (
          <MainLoader />
        ) : (
          <div>
            {`Hello, ${profile?.fullName}! ...Your email is ${profile?.email}.`}
          </div>
        )}
      </PageWrapper>
    </AppTemplate>
  );
};

export default ProfilePage;
