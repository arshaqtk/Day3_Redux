import store from "./store.js";
import { increment,decrement } from "./action.js";

store.subscribe(()=>{
    console.log("updated state",store.getState())
})

store.dispatch(increment()); // count: 1
store.dispatch(increment()); // count: 2
store.dispatch(decrement());
store.dispatch(increment()); // count: 1
