const webpack = require('webpack');
const { merge } = require('webpack-merge');
const path = require('path');
const commonConfig = require('./webpack.common');
// const HtmlWebpackPlugin = require('html-webpack-plugin');
// const CopyWebpackPlugin = require('copy-webpack-plugin');
// const  BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const { version, description } = require("./package.json");
const name = 'xhm-ui';

let libraryTarget = process.env["LIBRARY_TARGET"];
let buildDir = process.env["BUILD_DIR"] || libraryTarget;

const buildConfig = {
    // mode: 'production',
    mode: 'development',
    entry: {
        [name]: [
            './src/index.js'
            // './src/app.js'
            // './src/demo/app.js'
        ]
    },
    output: {
        path: path.resolve(__dirname, `build/${libraryTarget}`), //`${__dirname}/build/${libraryTarget}`,
        filename: '[name].min.js',
        publicPath: './',
        libraryTarget: libraryTarget,
        library: name
    },
    devtool: "source-map",
    resolve: {
        modules: [path.resolve(__dirname, 'src'), 'node_modules'],
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json', '.less', '.scss'],
    },
    externals: {
        react: {
            commonjs: 'react',
            commonjs2: 'react',
            amd: 'react',
            root: 'React'
        },
        'react-dom': {
            commonjs: 'react-dom',
            commonjs2: 'react-dom',
            amd: 'react-dom',
            root: 'ReactDOM'
        }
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
        // new HtmlWebpackPlugin({ template: 'src/index.html' }),
        // new CopyWebpackPlugin([{
        //     from : path.join(__dirname, './src/static'),
        //     to : 'static'
        // }]),
        // new webpack.LoaderOptionsPlugin({
        //     minimize: true,
        //     options: {
        //         htmlLoader: {
        //             minimize: true,
        //             removeAttributeQuotes: false,
        //             caseSensitive: true
        //         }
        //     }
        // }),
        // new webpack.optimize.UglifyJsPlugin({
        //     beautify : false,
        //     output : {
        //         comments : false
        //     },
        //     compress: {
        //         warnings: false
        //     }
        // })
        // new BundleAnalyzerPlugin(),
        // new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/)
        new webpack.IgnorePlugin({
            resourceRegExp: /^\.\/locale$/,
            contextRegExp: /moment$/,
        }),
        new webpack.BannerPlugin(` \n ${name} v${version} \n ${description}`)
    ],
    // optimization: {
    //     // minimize: true
    //     // splitChunks: {
    //     //     cacheGroups: {
    //     //         venders: {
    //     //             // test: /[\\/]node_modules[\\/]/,
    //     //             test(module, chunks) {
    //     //                 //...
    //     //                 // console.log(module);
    //     //                 // console.log(module.context);
    //     //                 // return module.type === 'javascript/auto';
    //     //
    //     //                 return module.context && (
    //     //                     module.context.indexOf('/node_modules/') > -1 &&
    //     //                     module.context.indexOf('react') == -1 &&
    //     //                     module.context.indexOf('moment/locale') == -1
    //     //                 );
    //     //             },
    //     //             name: 'venders',
    //     //             chunks: 'all'
    //     //         },
    //     //         react: {
    //     //             test(module, chunks) {
    //     //                 //...
    //     //                 // console.log(module.context);
    //     //                 // return module.type === 'javascript/auto';
    //     //
    //     //                 // console.log(module.context);
    //     //                 // console.log(module.context && (module.context.indexOf('/node_modules/') > -1 && module.context.indexOf('react') > -1));
    //     //
    //     //                 return module.context && (module.context.indexOf('/node_modules/') > -1 && module.context.indexOf('react') > -1);
    //     //             },
    //     //             name: 'react-related',
    //     //             // minChunks: 1,
    //     //             chunks: 'all'
    //     //         },
    //     //         moment: {
    //     //             test(module, chunks) {
    //     //                 //...
    //     //                 // console.log(module.context);
    //     //                 // return module.type === 'javascript/auto';
    //     //
    //     //                 // console.log(module.context);
    //     //                 // console.log(module.context && (module.context.indexOf('/node_modules/') > -1 && module.context.indexOf('moment/locale') > -1));
    //     //
    //     //                 return module.context && (module.context.indexOf('/node_modules/') > -1 && module.context.indexOf('moment/locale') > -1);
    //     //             },
    //     //             name: 'moment-local',
    //     //             // minChunks: 1,
    //     //             chunks: 'all'
    //     //         }
    //     //     }
    //     // }
    // }
}

module.exports = merge(commonConfig, buildConfig);