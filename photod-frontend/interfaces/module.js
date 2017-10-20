// @flow

declare var module: {
    hot: {
        accept(path: string, callback: () => void): void;
        addStatusHandler(callback: (string) => void): void;
    };
};
