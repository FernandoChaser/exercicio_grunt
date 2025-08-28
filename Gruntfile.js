module.exports = function(grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON("package.json"),
    less: {
      build: {
        files: {
          "dist/styles.css": "src/styles.less"
        }
      }
    },
    uglify: {
      build: {
        files: {
          "dist/app.min.js": ["src/app.js"]
        }
      }
    }
  });

  // carregando tasks
  grunt.loadNpmTasks("grunt-contrib-less");
  grunt.loadNpmTasks("grunt-contrib-uglify");

  // tarefa padrão
  grunt.registerTask("default", ["less", "uglify"]);
};
