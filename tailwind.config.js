module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      sm: '375px',
      md: '450px',
      lg: '1440px',
    },
    extend: {
      colors: {
        lightRed:'hsl(0, 100%, 67%)',
        orangeYellow: 'hsl(39, 100%, 56%)',
        greenTeal: 'hsl(166, 100%, 37%)',
        cobaltBlue: 'hsl(234, 85%, 45%)',
        lightSlateBlue: 'hsl(252, 100%, 67%)',
        lightRoyalBlue: 'hsl(241, 81%, 54%)',
        violetBlue: 'hsla(256, 72%, 46%, 1)',
        paleBlue:  'hsl(221, 100%, 96%)',
        lightLavender:'hsl(241, 100%, 89%)',
        darkGrayBlue: 'hsl(224, 30%, 27%)',
      },
      fontFamily: {
        'HankenGrotesk': ['hankenGrotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}