// @flow

import React from 'react';

import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';

import Albums from 'pages/Albums';
import Directories from 'pages/Directories';
import Favorites from 'pages/Favorites';
import Locations from 'pages/Locations';
import Login from 'pages/Login';
import People from 'pages/People';
import Settings from 'pages/Settings';
import Tags from 'pages/Tags';

import NotFound from 'pages/NotFound';
import Error from 'pages/Error';

import ErrorBoundary from './ErrorBoundary';

import { toGlobalId } from 'graphql-relay';

/**
 * Type declaration for Props.
 */
type Props = {||};

/**
 * The component.
 */
export default class App extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    render() {
        return (
            <Router>
                <ErrorBoundary component={Error}>
                    <Switch>
                        <Redirect exact from='/' to='/directories'/>

                        <Route exact path='/login' component={
                            ({ history }) => <Login history={history} />
                        } />

                        <Route exact name='directories' path='/directories/:id?' component={
                            ({ match }) => (
                                <Directories id={match.params.id && toGlobalId('Directory', match.params.id)} />
                            )
                        } />
                        <Route exact path='/albums/:id?' component={
                            ({ match }) => (
                                <Albums id={match.params.id && toGlobalId('Album', match.params.id)} />
                            )
                        } />
                        <Route exact path='/favorites/:page?' component={
                            ({ match }) => (
                                <Favorites page={match.params.page} />
                            )
                        } />
                        <Route exact path='/tags/:tag?' component={
                            ({ match }) => (
                                <Tags tag={match.params.tag} />
                            )
                        } />
                        <Route exact path='/people/:id?' component={
                            ({ match }) => (
                                <People id={match.params.id && toGlobalId('Person', match.params.id)} />
                            )
                        } />
                        <Route exact path='/locations' component={
                            ({ match }) => (
                                <Locations />
                            )
                        } />
                        <Route exact path='/settings/:page?' component={
                            ({ match }) => (
                                <Settings page={match.params.page} />
                            )
                        } />

                        <Route component={NotFound} />
                    </Switch>
                </ErrorBoundary>
            </Router>
        );
    }
}
