const { resolve } = require('path');

module.exports = {
    module: {
        rules: [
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
                        plugins: ['@babel/plugin-proposal-optional-chaining']
                      },
                }]
            },
            {
                test: /\.css/,
                exclude: /node_modules/,
                use: [{ loader: 'style-loader' }, { loader: 'css-loader' }]
            },
            {
                test: /\.scss$/,
                exclude: /node_modules/,
                use: [
                    { loader: 'style-loader' },
                    { loader: 'css-loader' },
                    { loader: 'sass-loader' }
                ]
            },
            {
                test: /\.less$/,
                // exclude: /node_modules/,
                use: [
                    { loader: 'style-loader' },
                    { loader: 'css-loader' },
                    {
                        loader: 'less-loader',
                        options: {
                            lessOptions: {
                                // If you are using less-loader@5 please spread the lessOptions to options directly
                                modifyVars: {
                                    'primary-color': 'rgb(43, 149, 179)',
                                    'link-color': '#1DA57A',
                                    'border-radius-base': '2px'
                                },
                                javascriptEnabled: true
                            }
                        }
                    }
                ]
            },
            {
                test: /\.woff(2)?(\?v=[0-9]\.[0-9]\.[0-9])?$/,
                exclude: /node_modules/,
                loader: 'url-loader',
                options: {
                    limit: 10000,
                    minetype: 'application/font-woff'
                }

                // }, {
                //     test: /\.(ttf|eot|svg|jpg)(\?v=[0-9]\.[0-9]\.[0-9])?$/, exclude: /node_modules/, loader: "file-loader"
            },
            {
                test: /\.(jpg|jpeg|png|gif)$/,
                use: [{ loader: 'url-loader', options: { limit: 81920 } }],
                exclude: /node_modules/
                // }, {
                //   test: /\.woff(2)?(\?v=[0-9]\.[0-9]\.[0-9])?$/,
                //   exclude: /node_modules/,
                //   use: [{
                //     loader: "url-loader", options: {
                //       limit: 10000, minetype: "application/font-woff"
                //     }
                //   }]
            },
            {
                test: /\.(ttf|eot|svg)(\?v=[0-9]\.[0-9]\.[0-9])?$/,
                exclude: /node_modules/,
                use: [{ loader: 'file-loader', options: { limit: 8192 } }]
            }
        ]
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, './src')
        }
    }
};
