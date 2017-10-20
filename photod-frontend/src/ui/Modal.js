// @flow

import * as React from 'react';

import BaseModal from 'components/Modal';

/**
 * Type declaration for Props.
 */
export type Props = {
    children?: React.Node,
    buttons?: React.Node | React.ChildrenArray<React.Node>,
    title?: string,
    show: boolean,
    wide: boolean,
    onClose: () => void;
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
    static defaultProps = {
        show: false,
        wide: false,
    };

    /**
     * @inheritdoc
     */
    render() {
        return (
            <BaseModal>
                <div className={`uk-modal ${this.props.wide ? 'uk-modal-container' : ''} ${this.props.show ? 'uk-open tm-open' : ''}`}>
                    <div className='uk-modal-dialog uk-modal-body '>
                        {this.props.title && <h2 className='uk-modal-title'>{this.props.title}</h2>}

                        {this.props.children}

                        {this.props.buttons && <p className='uk-text-right'>
                            {this.props.buttons}
                        </p>}
                    </div>
                </div>
            </BaseModal>
        );
    }
}
