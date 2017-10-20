// @flow

import React from 'react';
import ReactDOM from 'react-dom';

import { AppContainer } from 'react-hot-loader';

import { ApolloProvider } from 'react-apollo';

import App from './App';

import ApolloClient from 'apollo-client';
import { createHttpLink } from 'apollo-link-http';
import { InMemoryCache, IntrospectionFragmentMatcher } from 'apollo-cache-inmemory';
import introspectionQueryResultData from 'graphql/fragmentTypes.json';

import { refresh } from 'modules/settings/actions';

import configureStore from 'modules/configureStore';

/*
 * Create a GraphQL client for data communication.
 */
if (process.env.DEMO) {
    throw new Error('Currently not supported.');
}

const fragmentMatcher = new IntrospectionFragmentMatcher({
    introspectionQueryResultData,
});

const client = new ApolloClient({
    link: createHttpLink({
        uri: '/graphql',
        credentials: 'include',
    }),
    cache: new InMemoryCache({
        fragmentMatcher,
    }),
});

/*
 * Create the global store that stores the application state. Components will
 * subscribe to data and changes that relate to this store.
 */
const store = configureStore();

/*
 * Export React for the debugging tools.
 */
if (process.env.NODE_ENV !== 'production') {
    window.React = React;
}

/*
 * Export the store for inspection while debugging.
 */
if (process.env.NODE_ENV !== 'production') {
    window.store = store;
}

/*
 * Initialize settings.
 */
store.dispatch(refresh());

/*
 * Mount the application to the DOM.
 */
const render = () => {
    ReactDOM.render((
        <AppContainer>
            <ApolloProvider client={client} store={store}>
                <App />
            </ApolloProvider>
        </AppContainer>
    ), document.getElementById('react'));
}; render();

/*
 * Enable support for hot-reloading the application.
 */
if (module.hot) {
    module.hot.accept('./App', render);
}
