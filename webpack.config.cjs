// 🐹 EasyCoding — webpack.config.cjs
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    // 🚀 entry point
    entry: path.resolve(__dirname, "src", "main.jsx"),

    // 📦 output bundle
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProd ? "assets/js/[name].[contenthash:8].js" : "assets/js/[name].js",
      chunkFilename: isProd
        ? "assets/js/[name].[contenthash:8].chunk.js"
        : "assets/js/[name].chunk.js",
      publicPath: "/EasyCoding/", // 🌍 GitHub Pages base
      clean: true, // 🧹 wipe dist each build
    },

    // 🧩 resolve extensions
    resolve: {
      extensions: [".jsx", ".js", ".json"],
      alias: {
        "@": path.resolve(__dirname, "src"), // ✨ import from "@/..."
      },
    },

    // 🛠️ modules / loaders
    module: {
      rules: [
        // ⚛️ JSX + JS via Babel
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              presets: [
                ["@babel/preset-env", { targets: "defaults" }],
                ["@babel/preset-react", { runtime: "automatic" }], // ✨ no React import needed
              ],
              cacheDirectory: true,
            },
          },
        },

        // 🎨 CSS
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
          ],
        },

        // 🖼️ images
        {
          test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
          type: "asset",
          parser: {
            dataUrlCondition: { maxSize: 8 * 1024 }, // 8kb inline
          },
          generator: {
            filename: "assets/img/[name].[contenthash:8][ext]",
          },
        },

        // 🔤 fonts
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: "asset/resource",
          generator: {
            filename: "assets/fonts/[name].[contenthash:8][ext]",
          },
        },

        // 🔊 sounds (sprite sounds! 🐱)
        {
          test: /\.(mp3|wav|ogg)$/i,
          type: "asset/resource",
          generator: {
            filename: "assets/audio/[name].[contenthash:8][ext]",
          },
        },
      ],
    },

    // 🧩 plugins
    plugins: [
      // 📄 injects bundled JS into static/index.html
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, "static", "index.html"),
        filename: "index.html",
        inject: "body",
        minify: isProd
          ? {
              collapseWhitespace: true,
              removeComments: true,
              removeRedundantAttributes: true,
              useShortDoctype: true,
              minifyCSS: true,
              minifyJS: true,
            }
          : false,
      }),

      // 🎨 extract CSS in prod
      ...(isProd
        ? [
            new MiniCssExtractPlugin({
              filename: "assets/css/[name].[contenthash:8].css",
              chunkFilename: "assets/css/[name].[contenthash:8].chunk.css",
            }),
          ]
        : []),
    ],

    // 🐛 devtools
    devtool: isProd ? false : "eval-cheap-module-source-map",

    // ⚡ dev server
    devServer: {
      static: {
        directory: path.resolve(__dirname, "static"),
        publicPath: "/",
      },
      port: 3000,
      open: true,
      hot: true,
      historyApiFallback: true,
      compress: true,
      client: {
        overlay: { errors: true, warnings: false },
      },
    },

    // 📊 performance
    performance: {
      hints: isProd ? "warning" : false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },

    // 🎯 optimization
    optimization: {
      splitChunks: {
        chunks: "all",
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendors",
            priority: -10,
          },
        },
      },
      runtimeChunk: "single",
    },
  };
};