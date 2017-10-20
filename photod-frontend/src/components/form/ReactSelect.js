// @flow

import autobind from 'autobind-decorator';

import * as React from 'react';

import Select from 'react-select';

import PropTypes from 'prop-types';

import Validatable from './Validatable';

import type { ErrorHelp } from './types';

import 'react-select/less/default.less';

/**
 * Type declaration for Props.
 */
export type Props = {
    className?: string,
    errorHelp?: ErrorHelp,
    loadOptions: any,
    name: string,
    multiple: boolean,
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
    static contextTypes = {
        formGroup: PropTypes.object,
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
        const { errorHelp, name, validate, loadOptions, multiple } = this.props;

        return (
            <Validatable errorHelp={errorHelp} getValue={this.getValue} name={name} validate={validate}>
                <Select.Async loadOptions={loadOptions} multi={multiple} value={this.state.value} onChange={this.handleChange} />
            </Validatable>
        );
    }
}
