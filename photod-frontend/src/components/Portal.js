// @flow

import React from 'react';

import ReactDOM from 'react-dom';

/**
 * Type declaration for Props.
 */
type Props = {
    children?: React.Element<*>,
    target: string,
};

/**
 * The component.
 */
export default class Modal extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    render() {
        return ReactDOM.createPortal(
            this.props.children,
            document.getElementById(this.props.target),
        );
    }
}
