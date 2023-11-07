module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},

   
   
    'postcss-purgecss': {
      content: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
    },
    'autoprefixer': {},
    
  },

}
