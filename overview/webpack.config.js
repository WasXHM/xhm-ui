const path = require('path');
const { merge } = require('webpack-merge');
const commonConfig = require('../webpack.common');
const HtmlWebpackPlugin = require('html-webpack-plugin');

// let BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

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
        publicPath: ''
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
    module: {
        rules: [
            // all files with a `.ts` or `.tsx` extension will be handled by `ts-loader`
            {
                // test: /\.(js|jsx)$/,
                test: /\.(ts|js)x?$/,
                exclude: /node_modules/,
                use: [{
                    loader: 'babel-loader',
                    options: {
                        presets: [
                          "@babel/preset-env",
                          "@babel/preset-react",
                          "@babel/preset-typescript",
                        ],
                      },
                }]
            },
        ]
    },
    plugins: [
        // new webpack.DefinePlugin({
        //       'process.env':{
        //           'NODE_ENV': JSON.stringify('production')
        //       }
        //   }),
        // new webpack.optimize.UglifyJsPlugin({
        //   sourceMap: true,
        //   compress: {
        //     warnings: false
        //   }
        // }),
        // new webpack.LoaderOptionsPlugin({
        //   minimize: true
        // }),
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
