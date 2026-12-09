const path = require('path');
const webpack = require('webpack');
const { merge } = require('webpack-merge');
const commonConfig = require('../webpack.common');
const HtmlWebpackPlugin = require('html-webpack-plugin');
// import dotenv from 'dotenv';
const dotenv = require('dotenv');

// let BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

dotenv.config({ path: path.join(__dirname, '.env') });

console.log('ANALYTICS_URL: ', JSON.stringify(process.env.ANALYTICS_URL));

const config = {
    mode: 'development',
    entry: {
        index: [
            `${__dirname}/src/index.js`
            // './src/demo/app.js'
        ]
    },
    output: {
        path: path.resolve(__dirname, '../dist/overview-dist'),
        filename: '[name].js',
        publicPath: '/xhm-ui-overview/'
    },
    resolve: {
        modules: [path.resolve(__dirname, 'src'), 'node_modules'],
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
        alias: {
            // 'xhm-ui': path.resolve(__dirname, './../src'),
            // 'xhm-ui': path.join(__dirname, './../build/src')
            'xhm-ui': path.join(__dirname, './../src')
        }
    },
    plugins: [
        new webpack.DefinePlugin({
            //   'process.env':{
            //       'NODE_ENV': JSON.stringify('production')
            //   }
            'process.env.ANALYTICS_URL':
                JSON.stringify(process.env.ANALYTICS_URL)
        }),
        // new webpack.optimize.UglifyJsPlugin({
        //   sourceMap: true,
        //   compress: {
        //     warnings: false
        //   }
        // }),
        // new webpack.LoaderOptionsPlugin({
        //   minimize: true
        // }),
        new webpack.IgnorePlugin({
            resourceRegExp: /^\.\/locale$/,
            contextRegExp: /moment$/
        }),
        new HtmlWebpackPlugin({ template: `${__dirname}/src/index.html` })
        // new CopyWebpackPlugin([{
        //     from : path.join(__dirname, './src/static'),
        //     to : 'static'
        // }]),
        // new BundleAnalyzerPlugin()
    ],
    // optimization: {
    //     splitChunks: {
    //
    //     }
    // }
    // default config
    // optimization: {
    //     splitChunks: {
    //         chunks: 'async',
    //         minSize: 2000,
    //         minRemainingSize: 0,
    //         minChunks: 1,
    //         maxAsyncRequests: 30,
    //         maxInitialRequests: 30,
    //         enforceSizeThreshold: 2000,
    //         cacheGroups: {
    //             defaultVendors: {
    //                 test: /[\\/]node_modules[\\/]/,
    //                 priority: -10,
    //                 reuseExistingChunk: true,
    //                 enforceSizeThreshold: 2000
    //             },
    //             default: {
    //                 minChunks: 2,
    //                 priority: -20,
    //                 reuseExistingChunk: true
    //             }
    //         }
    //     }
    // }
};

module.exports = merge(commonConfig, config);
