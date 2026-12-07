const BASE_URL = "https://webinars.webdev.education-services.ru/sp7-api";

let sellers;
let customers;
let lastQuery;
let lastResult;

// Добавим проверку внутри mapRecords
const mapRecords = (data) => {
  // Если sellers или customers еще не загрузились, возвращаем как есть
  if (!sellers || !customers) return data;

  return data.map((item) => ({
    id: item.receipt_id,
    date: item.date,
    seller: sellers[item.seller_id],
    customer: customers[item.customer_id],
    total: item.total_amount,
  }));
};

const getIndexes = async () => {
  if (sellers && customers) return { sellers, customers };

  const [sRes, cRes] = await Promise.all([
    fetch(`${BASE_URL}/sellers`),
    fetch(`${BASE_URL}/customers`),
  ]);

  sellers = await sRes.json();
  customers = await cRes.json();

  return { sellers, customers };
};

const getRecords = async (query = {}, isUpdated = false) => {
  const apiQuery = { ...query };

  if (apiQuery.totalFrom) {
    apiQuery.total_gte = apiQuery.totalFrom;
    delete apiQuery.totalFrom;
  }
  if (apiQuery.totalTo) {
    apiQuery.total_lte = apiQuery.totalTo;
    delete apiQuery.totalTo;
  }

  const qs = new URLSearchParams(apiQuery);
  const nextQuery = qs.toString();

  if (lastQuery === nextQuery && !isUpdated) return lastResult;

  const response = await fetch(`${BASE_URL}/records?${nextQuery}`);
  const records = await response.json();

  lastQuery = nextQuery;

  const dataToMap = Array.isArray(records) ? records : records.items || [];

  lastResult = {
    total: records.total || dataToMap.length,
    items: mapRecords(dataToMap),
  };

  return lastResult;
};

export const api = { getIndexes, getRecords };

