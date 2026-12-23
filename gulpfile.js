const { src, dest, watch, series } = require('gulp');
const browserify = require('browserify');
const babelify = require('babelify');
const source = require('vinyl-source-stream');
const buffer = require('vinyl-buffer');
const sourcemaps = require('gulp-sourcemaps');

function bundle() {
  return browserify({
    entries: ['./src/js/app.js'],
    debug: true
  })
    .transform(babelify, {
      presets: ['@babel/preset-env']
    })
    .bundle()
    .pipe(source('bundle.js'))
    .pipe(buffer())
    .pipe(sourcemaps.init({ loadMaps: true }))
    .pipe(sourcemaps.write('.'))
    .pipe(dest('dist'));
}

function copyStaticFiles() {
  return src([
    'src/index.html',
    'src/styles/**/*',
    'src/assets/**/*'
  ], { base: 'src', encoding: false }).pipe(dest('dist'));
}

const build = series(bundle, copyStaticFiles);

function watchFiles() {
  watch('src/**/*', series(build));
}

exports.build = build;
exports.watch = series(build, watchFiles);
exports.default = build;
