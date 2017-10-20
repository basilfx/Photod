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
    labelCancel: string,
    labelSubmit: string,
    onSubmit: () => void,
    onCancel?: () => void,
};

/**
 * The component.
 */
export default class SubmitModal extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static defaultProps = {
        labelCancel: 'Cancel',
        labelSubmit: 'Submit',
    };

    /**
     * @inheritdoc
     */
    render() {
        const { onSubmit, onCancel, labelSubmit, labelCancel, ...otherProps } = this.props;

        const buttons = [
            <Button key='submit' buttonStyle='primary' onClick={onSubmit}>
                {labelSubmit}
            </Button>,
            <Button key='cancel' buttonStyle='danger' onClick={typeof onCancel === 'function' ? onCancel : this.props.onClose}>
                {labelCancel}
            </Button>,
        ];

        return (
            <Modal {...otherProps} buttons={buttons}>
                {this.props.children}
            </Modal>
        );
    }
}
