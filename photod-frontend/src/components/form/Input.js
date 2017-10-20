// @flow

import autobind from 'autobind-decorator';

import * as React from 'react';

import PropTypes from 'prop-types';

import Validatable from './Validatable';

import type { ErrorHelp } from './types';

/**
 * Different types of inputs.
 */
type InputType =
    'checkbox' |
    'email' |
    'hidden' |
    'password' |
    'select' |
    'text' |
    'textarea';

/**
 * Type declaration for Props.
 */
type Props = {
    children?: React.Node,
    className: string,
    errorHelp?: ErrorHelp,
    multiple: boolean,
    name: string,
    onChange?: (string, mixed) => void,
    type: InputType,
    validate?: string,
    value?: mixed,
};

/**
 * Wrapper for FormControl component that adds validation.
 */
export default class Input extends React.Component<Props> {
    /**
     * The rendered input element.
     *
     * @type {?HTMLInputElement}
     */
    input: ?(HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement);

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
    static defaultProps = {
        className: '',
        multiple: false,
    };

    /**
     * Return the values of this control.
     *
     * @return {mixed} Form control value.
     */
    @autobind getValue(): mixed {
        if (!this.input) {
            throw new Error('Cannot get value of unbound input.');
        }

        const input: any = this.input;

        if (this.props.type === 'file') {
            if (this.props.multiple) {
                return input.files;
            }

            return input.files[0];
        }
        else if (this.props.type === 'checkbox') {
            return input.checked;
        }

        return this.input.value;
    }

    /**
     * @inheritdoc
     */
    render() {
        const { errorHelp, name, validate, value, className, onChange, ...props } = this.props;

        // Fix Flow errors by redefining props.
        const newProps: any = props;

        // The value of a file input cannot be set.
        if (this.props.type !== 'file') {
            if (this.props.type === 'checkbox') {
                newProps.checked = !!value;
            }
            else {
                newProps.value = value;
            }
        }

        // Improve the onChange event, if set.
        if (onChange) {
            newProps.onChange = event => {
                onChange(name, this.getValue());
            };
        }

        const formGroup = this.context.formGroup;

        let type;

        if (this.props.type === 'checkbox') {
            type = 'uk-checkbox';
        }
        else if (this.props.type === 'textarea') {
            type = 'uk-textarea';
        }
        else if (this.props.type === 'select') {
            type = 'uk-select';
        }
        else {
            type = 'uk-input';
        }

        const newClassName = `${type} ${formGroup && formGroup.state.errors ? 'uk-form-danger' : ''} ${String(className)}`.trim();

        let control;

        if (this.props.type === 'textarea') {
            control = (
                <textarea ref={element => (this.input = element)} className={newClassName} name={name} {...props} />
            );
        }
        else if (this.props.type === 'select') {
            control = (
                <select ref={element => (this.input = element)} className={newClassName} name={name} {...props}>
                    {this.props.children}
                </select>
            );
        }
        else {
            control = (
                <input ref={element => (this.input = element)} className={newClassName} name={name} {...props} />
            );
        }

        return (
            <Validatable errorHelp={errorHelp} getValue={this.getValue} name={name} validate={validate}>
                {control}
            </Validatable>
        );
    }
}
