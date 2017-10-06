import Loadable from 'react-loadable';

import Loading from 'components/Loading';

/**
 * Loadable version of the DateTime component, for bundle splitting.
 *
 * @type React.Component<*, *, *>
 */
export default Loadable({
    loader: () => import('./Map'),
    loading: Loading,
});
