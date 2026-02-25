const path = require("path");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
  // We still check the mode, but we will force the output to be readable below
  const isProduction = argv.mode === "production";

  return {
    entry: {
      index: "./src/index.tsx",
    },
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "[name].js",
      chunkFilename: "[name].[contenthash].js",
    },
    // -------------------------------------------------------------------------
    // CHANGE IS HERE: Disable minification to keep code "Expanded" / Readable
    // -------------------------------------------------------------------------
    optimization: {
      minimize: false, // <--- This stops the code from being compressed
      // splitChunks: {
      //   cacheGroups: {
      //     commons: {
      //       test: /[\\/]node_modules[\\/]/,
      //       name: "vendors",
      //       chunks: "all",
      //     },
      //   },
      // },
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx|ts|tsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              presets: ["@babel/preset-env", "@babel/preset-react", "@babel/preset-typescript"],
            },
          },
        },
        {
          test: /\.svg$/,
          use: [
            {
              loader: "@svgr/webpack",
              options: {
                typescript: true,
                ext: "tsx",
              },
            },
          ],
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          use: [
            {
              loader: 'file-loader',
              options: {
                name: '[path][name].[ext]',
              },
            },
          ],
        },
      ],
    },
    resolve: {
      extensions: [".js", ".jsx", ".ts", ".tsx", ".svg"],
    },
    plugins: [
      // new HtmlWebpackPlugin({
      //   // template: './index.html',
      //   // filename: 'index.html',
      //   // inject: 'body',
      //   // publicPath: '/', 
      // }),
      // new CopyPlugin({
      //   // patterns: [
      //   //   { from: "e", to: "e" },
      //   // ],
      // }),
    ],
    devServer: {
      historyApiFallback: true,
      static: {
        directory: path.resolve(__dirname, "dist"),
      },
      compress: true,
      port: 3006,
      open: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      allowedHosts: ["ip-studio.test"],
    },
  };
};