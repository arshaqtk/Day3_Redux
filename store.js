import { createStore, applyMiddleware, compose } from "redux";
import counterReducer from "./counter.js";
import { createLogger } from "redux-logger";


// const logger=store=>next=>action=>{
// console.log("dispatching",action)
// const res=next(action)
// console.log("next state",store.getState())
// return res
// }

const logger=createLogger()

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const store = createStore(
  counterReducer,
  composeEnhancers(applyMiddleware(logger))
);

export default store;