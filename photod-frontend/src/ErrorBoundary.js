// @flow

import * as React from 'react';

import PropTypes from 'prop-types';

/**
 * Type declaration for Props.
 */
type Props = {
    children?: React.Node,
    component: any,
};

/**
 * Type declaration for State..
 */
type State = {
    error: ?Error,
};

/**
 * The component.
 */
export default class ErrorBoundary extends React.Component<Props, State> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    state: State;

    /**
     * @inheritdoc
     */
    static contextTypes = {
        router: PropTypes.object.isRequired,
    };

    /**
     * @inheritdoc
     */
    constructor(props: Props) {
        super(props);

        this.state = {
            error: null,
        };
    }

    /**
     * @inheritdoc
     */
    componentDidMount() {
        // Install a module status listener that clears the error after a
        // module reloaded (so we could try again).
        if (module.hot) {
            module.hot.addStatusHandler((status) => {
                if (status === 'idle') {
                    this.setState({
                        error: null,
                    });
                }
            });
        }

        // Install a history listener that will reload the page for any link
        // clicked while the error page is active.
        this.context.router.history.listen(() => {
            if (this.state.error) {
                window.location.reload();
            }
        });
    }

    /**
     * @inheritdoc
     */
    componentDidCatch(error: Error, info: mixed) {
        this.setState({
            error,
        });

        // Pass on error to third-party error handlers.
        if (window.handleError) {
            window.handleError(error, info);
        }
    }

    /**
     * @inheritdoc
     */
    render() {
        if (this.state.error) {
            const ErrorComponent = this.props.component;

            return <ErrorComponent error={this.state.error} />;
        }

        return this.props.children;
    }
}
