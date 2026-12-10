import { makeIndex } from "./lib/utils.js";

const BASE_URL = "https://webinars.webdev.education-services.ru/sp7-api";

export function initData(sourceData) {
  let sellers = {};
  let customers = {};
  let lastResult;
  let lastQuery;

  const mapRecords = (data) =>
    data.map((item) => ({
      id: item.receipt_id,
      date: item.date,
      seller: sellers[item.seller_id] || "Unknown",
      customer: customers[item.customer_id] || "Unknown",
      total: item.total_amount,
    }));

  const getIndexes = async () => {
    if (Object.keys(sellers).length === 0) {
      const [s, c] = await Promise.all([
        fetch(BASE_URL + "/sellers").then((res) => res.json()),
        fetch(BASE_URL + "/customers").then((res) => res.json()),
      ]);

      sellers = s;
      customers = c;
    }
    return { sellers, customers };
  };

  const getRecords = async (query = {}, isUpdated = false) => {
    const cleanQuery = {};
    for (const key in query) {
      if (key === "rowsPerPage" || key === "total") continue;
      if (
        query[key] !== undefined &&
        query[key] !== "" &&
        query[key] !== null
      ) {
        cleanQuery[key] = query[key];
      }
    }

    const qs = new URLSearchParams(cleanQuery);
    const nextQuery = qs.toString();

    if (lastQuery === nextQuery && !isUpdated) {
      return lastResult;
    }

    const response = await fetch(BASE_URL + "/records?" + nextQuery);
    const records = await response.json();

    lastQuery = nextQuery;
    lastResult = {
      total: records.total || 0,
      items: mapRecords(records.items || []),
    };

    return lastResult;
  };

  return {
    getIndexes,
    getRecords,
  };
}
