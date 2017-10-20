// @flow

import autobind from 'autobind-decorator';

import React from 'react';

import PropTypes from 'prop-types';

/**
 * Type declaration for Props.
 */
type Props = {
    className: string,
    value?: mixed,
};

/**
 * Radio option, which should be placed in a RadioGroup component.
 */
export default class Radio extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static contextTypes = {
        radioGroup: PropTypes.object,
    };

    /**
     * @inheritdoc
     */
    static defaultProps = {
        className: '',
    };

    /**
     * Handle the change event and pass it on to the parent.
     *
     * @returns {void}
     */
    @autobind handleChange() {
        this.context.radioGroup.handleChange(this.props.value);
    }

    /**
     * @inheritdoc
     */
    render() {
        const { value, className, ...props } = this.props;

        const radioGroup = this.context.radioGroup;

        const newClassName = `uk-radio ${String(className)}`.trim();

        const checked = (value === radioGroup.props.value);

        return (
            <input type='radio' onChange={this.handleChange} checked={checked} className={newClassName} {...props} />
        );
    }
}
