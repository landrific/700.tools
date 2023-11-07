module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},

    'postcss-import': {},
    'tailwindcss': {},
    'postcss-purgecss': {
      content: ['./pages/**/*.js', './components/**/*.js'],
    },
    'autoprefixer': {},
    
  },

}
