// @flow

import autobind from 'autobind-decorator';

import * as React from 'react';

import PropTypes from 'prop-types';

import Validatable from './Validatable';

import type { ErrorHelp } from './types';

/**
 * Type declaration for Props.
 */
type Props = {
    children?: React.Node,
    className?: string,
    errorHelp?: ErrorHelp,
    name: string,
    onChange?: (string, mixed) => void,
    validate?: string,
    value?: mixed,
};

/**
 * Type declaration for State.
 */
type State = {
    value: ?mixed,
};

/**
 * Wrapper for Radio components that adds validation.
 */
export default class RadioGroup extends React.Component<Props, State> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static childContextTypes = {
        radioGroup: PropTypes.object,
    };

    /**
     * @inheritdoc
     */
    constructor(props: Props) {
        super(props);

        this.state = {
            value: props.value,
        };
    }

    /**
     * @inheritdoc
     */
    getChildContext() {
        return {
            radioGroup: this,
        };
    }

    /**
     * Handle the change event, which is invoked by the child Radio components.
     *
     * @param {mixed} value The new value.
     * @returns {void}
     */
    @autobind handleChange(value: mixed) {
        this.setState({
            value,
        });

        if (this.props.onChange) {
            this.props.onChange(this.props.name, value);
        }
    }

    /**
     * Return the values of this control.
     *
     * @return {mixed} Form control value.
     */
    @autobind getValue(): mixed {
        return this.state.value;
    }

    /**
     * @inheritdoc
     */
    render() {
        const { errorHelp, name, validate } = this.props;

        return (
            <Validatable errorHelp={errorHelp} getValue={this.getValue} name={name} validate={validate}>
                {this.props.children}
            </Validatable>
        );
    }
}
