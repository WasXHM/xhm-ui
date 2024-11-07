const gulp = require("gulp");
const replace = require("gulp-replace");

let dir = process.env["BABEL_ENV"] === 'commonjs' ? 'lib' : 'es';

gulp.src(`./${dir}/**/*.js`)
    .pipe(replace(".scss", ".css"))
    .pipe(gulp.dest(`./${dir}`));