import React, { createContext, useReducer } from "react";

// Initial state
const initialState = {
  auth: {},        // { user: {...}, token }
  accounts: [],
  payees: [],
  payments: [],
  approvalTasks: [],
  alerts: [],
  audit: []
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return { ...state, auth: { user: action.payload } };
    case "LOGOUT":
      return { ...state, auth: {} };
    case "SET_ACCOUNTS":
      return { ...state, accounts: action.payload };
    default:
      return state;
  }
}

export const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}
