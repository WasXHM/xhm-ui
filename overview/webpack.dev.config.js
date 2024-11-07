const { merge } = require('webpack-merge');
const config = require('./webpack.config.js');

const port = 8457;

const baseHref = '/xhm-ui-overview/';

module.exports = merge(config, {
    devtool: 'inline-source-map',
    devServer: {
        historyApiFallback: true,
        contentBase: `${__dirname}/src/`,
        host: 'localhost',
        port,
        inline: true,
        proxy: [
            {
                path: `${baseHref}**`,
                target: {
                    host: 'localhost',
                    port: port
                },
                pathRewrite: {
                    [`^${baseHref}`]: '/'
                }
            }
        ]
    }
});
