// @flow

import localStorage from './localStorage';
import sessionStorage from './sessionStorage';

export default [
    {
        scope: 'local',
        get: () => {
            return localStorage.get('settings', {});
        },
        set: (dispatch: Dispatch<*>, state: any, settings: { [string]: any }): void => {
            localStorage.set('settings', settings);
        },
    },
    {
        scope: 'session',
        get: () => {
            return sessionStorage.get('settings', {});
        },
        set: (dispatch: Dispatch<*>, state: any, settings: { [string]: any }): void => {
            sessionStorage.set('settings', settings);
        },
    },
    {
        scope: 'user',
        get: () => {
            return localStorage.get('user-settings', {});
        },
        set: (dispatch: Dispatch<*>, state: any, settings: { [string]: any }): void => {
            localStorage.set('user-settings', settings);
        },
    },
];
