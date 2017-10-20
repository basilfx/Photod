// @flow

import * as React from 'react';

import Modal from './Modal';
import Button from './Button';

// Temporary.
type ModalProps = {
    children?: React.Node,
    buttons?: React.Node | React.ChildrenArray<React.Node>,
    title?: string,
    show: boolean,
    wide: boolean,
    onClose: () => void;
};

/**
 * Type declaration for Props.
 */
type Props = {
    ...ModalProps,
    children?: React.Node,
    labelOk: string,
    onOk?: () => void,
};

/**
 * The component.
 */
export default class AlertModal extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static defaultProps = {
        labelOk: 'Ok',
    };

    /**
     * @inheritdoc
     */
    render() {
        const { onOk, labelOk, ...otherProps } = this.props;

        const buttons = [
            <Button key='cancel' buttonStyle='primary' onClick={typeof onOk === 'function' ? onOk : this.props.onClose}>
                {labelOk}
            </Button>,
        ];

        return (
            <Modal {...otherProps} buttons={buttons}>
                {this.props.children}
            </Modal>
        );
    }
}
