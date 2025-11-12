import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import {thunk} from 'redux-thunk';

import heroes from '../reducers';
import filters from '../reducers';

const strinMiddleware = () => (next) => (action) => {
    if(typeof action === 'string') {{
        return next({
            type: action
        })
    }}
    return next(action);
}

const store = createStore( 
                        combineReducers({heroes, filters}), 
                        compose(
                            applyMiddleware(thunk, strinMiddleware),
                            window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
                        ));

export default store;