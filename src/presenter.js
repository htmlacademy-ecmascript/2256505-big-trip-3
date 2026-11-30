import { render, RenderPosition } from './render.js';
import FiltersView from './view/filters-view.js';
import SortingView from './view/sorting-view.js';
import EditFormView from './view/edit-form-view.js';
import CreationFormView from './view/creation-form-view.js';
import PointView from './view/point-view.js';

const points = [
  {
    date: 'MAR 18',
    datetime: '2019-03-18',
    icon: 'taxi',
    title: 'Taxi Amsterdam',
    startTime: '2019-03-18T10:30',
    startTimeView: '10:30',
    endTime: '2019-03-18T11:00',
    endTimeView: '11:00',
    duration: '30M',
    price: 20,
    offers: [{ title: 'Order Uber', price: 20 }],
    isFavorite: true,
  },
  {
    date: 'MAR 18',
    datetime: '2019-03-18',
    icon: 'flight',
    title: 'Flight Chamonix',
    startTime: '2019-03-18T12:25',
    startTimeView: '12:25',
    endTime: '2019-03-18T13:35',
    endTimeView: '13:35',
    duration: '01H 10M',
    price: 160,
    offers: [
      { title: 'Add luggage', price: 50 },
      { title: 'Switch to comfort', price: 80 },
    ],
    isFavorite: false,
  },
  {
    date: 'MAR 18',
    datetime: '2019-03-18',
    icon: 'drive',
    title: 'Drive Chamonix',
    startTime: '2019-03-18T14:30',
    startTimeView: '14:30',
    endTime: '2019-03-18T16:05',
    endTimeView: '16:05',
    duration: '01H 35M',
    price: 160,
    offers: [{ title: 'Rent a car', price: 200 }],
    isFavorite: true,
  },
];

const renderBoard = () => {
  const filtersContainer = document.querySelector('.trip-controls__filters');
  render(new FiltersView(), filtersContainer, RenderPosition.BEFOREEND);

  const tripEventsContainer = document.querySelector('.trip-events');

  // Порядок отрисовки задаёт порядок в DOM
  render(new SortingView(), tripEventsContainer, RenderPosition.BEFOREEND);

  // Форма редактирования — первой в списке
  render(new EditFormView(), tripEventsContainer, RenderPosition.BEFOREEND);

  // Три точки маршрута
  points.forEach((point) => {
    render(new PointView(point), tripEventsContainer, RenderPosition.BEFOREEND);
  });

  // Форма создания — в конце
  render(new CreationFormView(), tripEventsContainer, RenderPosition.BEFOREEND);
};

export default renderBoard;
