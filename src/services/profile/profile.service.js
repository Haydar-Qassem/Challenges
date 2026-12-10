import environment from "../../environment";
import { GET } from "../http.service";

export const getProfile = async () => {
  const response = await GET(environment.profile);
  return response;
};
