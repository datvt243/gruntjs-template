'use strict';

const path = require('node:path');

module.exports = function (grunt) {

  const src = 'src/';
  const dist = 'dist/';

  grunt.initConfig({

    clean: {
      dist: [dist]
    },

    pug: {
      html: {
        options: {
          // Per-page locals. `path` = relative link from the page back to dist/ ('.' or '..').
          data: (dest) => ({
            path: path.relative(path.dirname(dest), dist).replaceAll('\\', '/') || '.',
            nav: grunt.file.readJSON(`${src}data/navigation.json`)
          })
        },
        files: [{
          expand: true,
          cwd: `${src}pug`,
          src: ['**/*.pug', '!_*/**'],
          dest: dist,
          ext: '.html'
        }]
      }
    },

    sass: {
      options: {
        implementation: require('sass'),
        style: 'expanded',
        sourceMap: true
      },
      dist: {
        files: [{
          expand: true,
          cwd: `${src}sass`,
          src: ['*.sass'],
          dest: `${dist}css`,
          ext: '.css'
        }]
      }
    },

    // JS ships as native ES modules; images and fonts are copied as-is.
    copy: {
      assets: {
        files: [{
          expand: true,
          cwd: src,
          src: ['js/**', 'img/**', 'fonts/**'],
          dest: dist
        }]
      }
    },

    watch: {
      pug: {
        files: [`${src}pug/**/*.pug`, `${src}data/**/*.json`],
        tasks: ['pug']
      },
      sass: {
        files: [`${src}sass/**/*.sass`],
        tasks: ['sass']
      },
      assets: {
        files: [`${src}{js,img,fonts}/**`],
        tasks: ['copy']
      }
    },

    browserSync: {
      dev: {
        bsFiles: {
          src: [`${dist}**/*`]
        },
        options: {
          watchTask: true,
          server: dist
        }
      }
    }

  });

  grunt.loadNpmTasks('grunt-contrib-clean');
  grunt.loadNpmTasks('grunt-contrib-pug');
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-copy');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-browser-sync');

  grunt.registerTask('build', ['clean', 'pug', 'sass', 'copy']);
  grunt.registerTask('default', ['build', 'browserSync', 'watch']);

};
