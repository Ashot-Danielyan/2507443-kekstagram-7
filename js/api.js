const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '',
};

const Method = {
  GET: 'GET',
  POST: 'POST',
};

// Выполняем запрос и проверяем ответ сервера
const request = (route, method, body = null) =>
  fetch(`${BASE_URL}${route}`, { method, body })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status}`);
      }
      return response;
    });

// Получаем фотографии с сервера
const getData = () =>
  request(Route.GET_DATA, Method.GET)
    .then((response) => response.json());

// Отправляем данные формы на сервер.
const sendData = (body) =>
  request(Route.SEND_DATA, Method.POST, body);

export { getData, sendData };
