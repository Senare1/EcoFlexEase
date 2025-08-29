// useSafeFormatData.js

import useFormatData from "./useFormatData";

const useSafeFormatData = (params) => {
  const { data, ...restParams } = params;
  
  return useFormatData({
    data: Array.isArray(data) ? data : [],
    ...restParams
  });
};

export default useSafeFormatData;