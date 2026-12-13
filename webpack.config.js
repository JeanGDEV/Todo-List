export default{
    mode: "development",
    entry: "./src/index.html",
    output: {
        filename: "main.js",
        clean: true
    },
    experiments: {
        html: true,
        css: true
    },
    devtool: "eval-source-map",
    devServer:{
        watchFiles: ["./src/index.html"]
    }
}