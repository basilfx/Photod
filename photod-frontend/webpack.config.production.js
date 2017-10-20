const config = require('./webpack.config');
const webpack = require('webpack');

const BabiliPlugin = require('babili-webpack-plugin');
const BundleTracker = require('webpack-bundle-tracker');
const CompressionPlugin = require('compression-webpack-plugin');
const ExtractTextPlugin = require('extract-text-webpack-plugin');

module.exports = {
    devServer: config.devServer,
    devtool: false,
    entry: config.entry,
    module: {
        rules: config.module.rules.filter(
            rule => rule.enforce !== 'pre'
        ),
    },
    output: config.output,
    plugins: [
        new webpack.LoaderOptionsPlugin({
            minimize: true,
            debug: false,
        }),
        new webpack.EnvironmentPlugin({
            'NODE_ENV': 'production',
            'DEMO': false,
        }),
        new webpack.NoEmitOnErrorsPlugin(),
        new webpack.optimize.OccurrenceOrderPlugin(),
        new ExtractTextPlugin('style.[hash].css'),
        new BabiliPlugin(),
        new CompressionPlugin(),
        new BundleTracker({
            filename: 'stats.json',
        }),
    ],
    resolve: config.resolve,
};
