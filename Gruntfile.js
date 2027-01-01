'use strict';

var path = require('path');

module.exports = function (grunt) {

  var banner = '/*! Copyright: Vo Tan Dat - votan.it@gmail.com */\n';

  grunt.initConfig({

    conf: {
      src: 'src/',
      dist: 'dist/'
    },

    clean: {
      dist: ['<%= conf.dist %>']
    },

    imagemin: {
      images: {
        options: {
          optimizationLevel: 5
        },
        files: [{
          expand: true,
          cwd: '<%= conf.src %>img',
          src: ['**/*.{png,jpg,gif}'],
          dest: '<%= conf.dist %>img'
        }]
      }
    },

    uglify: {
      js: {
        options: {
          banner: banner
        },
        files: [{
          expand: true,
          cwd: '<%= conf.src %>js',
          src: '**/*.js',
          dest: '<%= conf.dist %>js'
        }]
      }
    },

    prettier: {
      options: {
        banner: banner
      },
      files: {
        src: ['<%= conf.dist %>js/**/*.js']
      }
    },

    pug: {
      html: {
        options: {
          pretty: true,
          // `path` = relative link from each page back to the dist root ('.' or '..'), computed from its output location.
          data: function (dest) {
            return {
              path: path.relative(path.dirname(dest), grunt.config('conf.dist')).replace(/\\/g, '/') || '.',
              nav: grunt.file.readJSON(grunt.config('conf.src') + 'data/navigation.json')
            };
          }
        },
        files: [{
          expand: true,
          cwd: '<%= conf.src %>pug',
          src: ['**/*.pug', '!_layouts/**', '!_parts/**', '!_mixins/**'],
          dest: '<%= conf.dist %>',
          ext: '.html'
        }]
      }
    },

    sass: {
      dist: {
        options: {
          implementation: require('sass'),
          outputStyle: 'expanded',
          // shortcut: partials still use @import; migrate to @use (sass-migrator) before Dart Sass 3.
          silenceDeprecations: ['import', 'legacy-js-api'],
          sourceMap: true
        },
        files: [{
          expand: true,
          cwd: '<%= conf.src %>sass',
          src: ['*.sass'],
          dest: '<%= conf.dist %>css',
          ext: '.css'
        }]
      }
    },

    watch: {
      pug: {
        files: ['<%= conf.src %>pug/**/*.pug', '<%= conf.src %>data/**/*.json'],
        tasks: ['pug']
      },
      sass: {
        files: ['<%= conf.src %>sass/**/*.sass'],
        tasks: ['sass']
      },
      js: {
        files: ['<%= conf.src %>js/**/*.js'],
        tasks: ['copy:js', 'prettier', 'eslint']
      }
    },

    compress: {
      sass: {
        options: {
          archive: 'compress/sass.zip'
        },
        files: [{
          expand: true,
          cwd: '<%= conf.src %>sass',
          src: ['**/*']
        }]
      }
    },

    copy: {
      js: {
        files: [{
          expand: true,
          cwd: '<%= conf.src %>js',
          src: ['**/*.js'],
          dest: '<%= conf.dist %>js'
        }]
      },
      svg: {
        files: [{
          expand: true,
          cwd: '<%= conf.src %>img',
          src: ['**/*.svg'],
          dest: '<%= conf.dist %>img'
        }]
      },
      fonts: {
        files: [{
          expand: true,
          cwd: '<%= conf.src %>sass/fonts',
          src: ['**/*'],
          dest: '<%= conf.dist %>css/fonts'
        }]
      },
      pdf: {
        files: [{
          expand: true,
          cwd: '<%= conf.src %>pdf',
          src: ['**/*.pdf'],
          dest: '<%= conf.dist %>pdf'
        }]
      }
    },

    browserSync: {
      dev: {
        options: {
          watchTask: true,
          server: '<%= conf.dist %>',
          files: ['<%= conf.dist %>**/*.{html,css,js}']
        }
      }
    },

    // Sends the built HTML to the online W3C validator.
    validation: {
      options: {
        reset: true,
        stoponerror: false,
        generateReport: false,
        reportpath: false
      },
      files: {
        src: ['<%= conf.dist %>**/*.html']
      }
    },

    htmllint: {
      defaultOptions: {
        options: Object.assign({ force: true }, grunt.file.readJSON('.htmllintrc')),
        src: ['<%= conf.dist %>**/*.html']
      }
    },

    csslint: {
      all: {
        // .csslintrc uses the CLI "ignore" list format; grunt-contrib-csslint wants rule: level pairs.
        options: grunt.file.readJSON('.csslintrc').ignore.reduce(function (opts, rule) {
          opts[rule] = false;
          return opts;
        }, { force: true, 'import': 1, 'vendor-prefix': 2 }),
        src: ['<%= conf.dist %>css/**/*.css']
      }
    },

    // Lints the source (not the build output) and only reports; fixes belong in src/.
    eslint: {
      options: {
        configFile: '.eslintrc',
        format: 'stylish',
        failOnError: false
      },
      target: ['<%= conf.src %>js/**/*.js']
    }

  });

  grunt.loadNpmTasks('grunt-contrib-clean');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-pug');
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-contrib-compress');
  grunt.loadNpmTasks('grunt-contrib-imagemin');
  grunt.loadNpmTasks('grunt-contrib-copy');
  grunt.loadNpmTasks('grunt-contrib-csslint');

  grunt.loadNpmTasks('grunt-prettier');
  grunt.loadNpmTasks('grunt-browser-sync');
  grunt.loadNpmTasks('grunt-w3c-html-validation');
  grunt.loadNpmTasks('grunt-htmllint');
  grunt.loadNpmTasks('grunt-eslint');

  grunt.registerTask('build', [
    'clean',
    'pug',
    'sass',
    'copy:js',
    'copy:svg',
    'copy:fonts',
    'copy:pdf',
    'prettier',
    'imagemin'
  ]);

  grunt.registerTask('default', [
    'build',
    'lint',
    'browserSync',
    'watch'
  ]);

  grunt.registerTask('quick', [
    'pug',
    'sass',
    'copy:js',
    'prettier',
    'eslint',
    'browserSync',
    'watch'
  ]);

  grunt.registerTask('lint', [
    'validation',
    'htmllint',
    'csslint',
    'eslint'
  ]);

};
