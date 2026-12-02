import { setData } from "../reducers/home.js";

export const fetch_data = () => async (dispatch, _getState, api) => {
  const data = await api.get("/220.202.208.249");
  dispatch(setData(data));
};
