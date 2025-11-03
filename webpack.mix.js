let mix = require('laravel-mix');
let path = require('path');
let postCss = require('@tailwindcss/postcss');
let BrowserSyncPlugin = require('browser-sync-webpack-plugin'); // ✅ correct plugin

mix.setResourceRoot('../');
mix.setPublicPath(path.resolve('./'));

mix.webpackConfig({
    watchOptions: { 
        ignored: [
            path.posix.resolve(__dirname, './node_modules'),
            path.posix.resolve(__dirname, './css'),
            path.posix.resolve(__dirname, './js')
        ] 
    },
    plugins: [
        new BrowserSyncPlugin({
            proxy: 'http://localhost/business1', // 🔧 change this if your local URL differs
            host: 'localhost',
            port: 3000,
            open: false,
            notify: false,
            files: [
                '**/*.php',
                'resources/**/*.(js|jsx|css)'
            ]
        }, { reload: true })
    ]
});

// ✅ React + Tailwind compilation
mix.js('resources/js/app.js', 'js').react();
mix.postCss("resources/css/app.css", "css", postCss);
mix.postCss("resources/css/editor-style.css", "css", postCss);

if (mix.inProduction()) {
    mix.version();
} else {
    mix.options({ manifest: false });
}


