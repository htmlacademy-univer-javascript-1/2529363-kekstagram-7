const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/'
};

const Method = {
  GET: 'GET',
  POST: 'POST'
};

const load = async (route, method = Method.GET, body = null) => {
  const response = await fetch(`${BASE_URL}${route}`, { method, body });

  if (!response.ok) {
    throw new Error(`Ошибка загрузки данных: ${response.status} ${response.statusText}`);
  }

  return response;
};

const getData = async () => {
  const response = await load(Route.GET_DATA);
  return response.json();
};
const sendData = (body) => load(Route.SEND_DATA, Method.POST, body);

export { getData, sendData };
