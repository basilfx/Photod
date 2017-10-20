// @flow

import * as React from 'react';

import TabItem from './TabItem';

import type { ComponentClass } from './types';

/**
 * Type declaration for Props.
 */
type Props = {
    children: ?React.ChildrenArray<React.Element<typeof TabItem>>,
    className: string,
    componentClass?: ComponentClass,
    divider?: boolean,
    large?: boolean,
};

/**
 * The component.
 */
export default class Tab extends React.Component<Props> {
    /**
     * @inheritdoc
     */
    props: Props;

    /**
     * @inheritdoc
     */
    static defaultProps = {
        className: '',
        componentClass: 'ul',
    };

    /**
     * @inheritdoc
     */
    render() {
        const className = `uk-tab ${this.props.className}`;
        const props = {
            className: className.trim(),
        };

        return React.createElement(
            String(this.props.componentClass), props, this.props.children
        );
    }
}
