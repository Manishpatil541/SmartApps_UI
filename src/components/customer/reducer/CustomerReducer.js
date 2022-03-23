export const FILTERS = {
  TODAY: 0,
  FIVE_DAYS: 1,
  ONE_MONTH: 2,
  SIX_MONTH: 3,
  ONE_YEAR: 4,
  MAX: 5,
};

function dateParser(dateString) {
  return new Date(Date.parse(dateString));
}

function compareDate(currentDate, compare) {
  return currentDate > compare;
}

export function customerReducer(state, action) {
  switch (action.type) {
    case FILTERS.TODAY:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                unit: "day",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers.filter((customer) =>
          compareDate(
            dateParser(customer.outcome_date),
            new Date(new Date().getTime() - 1 * (24 * 60 * 60000))
          )
        ),
      };
    case FILTERS.FIVE_DAYS:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                unit: "day",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers.filter((customer) =>
          compareDate(
            dateParser(customer.outcome_date),
            new Date(new Date().getTime() - 5 * (24 * 60 * 60000))
          )
        ),
      };
    case FILTERS.ONE_MONTH:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                unit: "day",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers.filter((customer) =>
          compareDate(
            dateParser(customer.outcome_date),
            new Date(new Date().setMonth(new Date().getMonth() - 1))
          )
        ),
      };
    case FILTERS.SIX_MONTH:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                minUnit: "month",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers.filter((customer) =>
          compareDate(
            dateParser(customer.outcome_date),
            new Date(new Date().setMonth(new Date().getMonth() - 6))
          )
        ),
      };
    case FILTERS.ONE_YEAR:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                minUnit: "month",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers.filter((customer) =>
          compareDate(
            dateParser(customer.outcome_date),
            new Date(new Date().setMonth(new Date().getMonth() - 12))
          )
        ),
      };
    case FILTERS.MAX:
      return {
        ...state,
        scales: {
          xAxes: [
            {
              type: "time",
              offset: true,
              time: {
                minUnit: "month",
              },
              gridLines: {
                display: false,
              },
            },
          ],
          yAxes: [
            {
              ticks: {
                beginAtZero: true,
                stepSize: 1,
              },
            },
          ],
        },
        filteredCustomer: state.customers,
      };
    case "set":
      return {
        customers: action.payload,
        filteredCustomer: action.payload,
      };
    default:
      return {};
  }
}
