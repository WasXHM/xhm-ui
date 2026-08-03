const { merge } = require('webpack-merge');
const config = require('./webpack.config.js');

const port = 8457;

const baseHref = '/xhm-ui-overview/';

module.exports = merge(config, {
    devtool: 'inline-source-map',
    devServer: {
        historyApiFallback: {
            index: `${baseHref}index.html`
        },
        contentBase: `${__dirname}/src/`,
        publicPath: baseHref,
        host: '127.0.0.1',
        port,
        inline: true
    }
});
