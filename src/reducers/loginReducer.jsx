export const loginReducer = (state, action) => {
  switch (action.type) {
    case "SET_EMAIL":
      return {
        ...state,
        email: action.payload,
      };

    case "SET_PASSWORD":
      return {
        ...state,
        password: action.payload,
      };

    case "SET_TOKEN":
      return {
        ...state,
        token: action.payload,
      };

    case "RESET":
      return {
        ...state,
        email: "",
        password: "",
      };

    case "LOGOUT":
      return {
        email: "",
        password: "",
        token: null,
      };

    default:
      return state;
  }
};