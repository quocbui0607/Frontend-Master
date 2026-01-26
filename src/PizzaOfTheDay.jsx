import { priceConverter } from "./hooks/useCurrency";
import { usePizzaOfTheDay } from "./hooks/usePizzaOfTheDay";

function PizzaOfTheDay() {
  const pizzaOfTheDay = usePizzaOfTheDay();

  if (!pizzaOfTheDay) {
    return <div>Loading ...</div>;
  }
  return (
    <div className="pizza-of-the-day">
      <h2>Pizza Of the Day</h2>
      <div>
        <div className="pizza-of-the-day-info">
          <h3>{pizzaOfTheDay.name}</h3>
          <p>{pizzaOfTheDay.description}</p>
          <p className="pizza-of-the-day-price">
            From: {priceConverter(pizzaOfTheDay.sizes.S)}
          </p>
        </div>
        <img
          src={pizzaOfTheDay.image}
          alt={pizzaOfTheDay.name}
          className="pizza-of-the-day-image"
        />
      </div>
    </div>
  );
}

export default PizzaOfTheDay;
