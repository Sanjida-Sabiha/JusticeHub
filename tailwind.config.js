/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    // Disable default container sizes
    container: {
      // Default values will be overridden
      center: true,
      padding: '0',
    },
    extend: {
      container: {
        center: true, 
        padding:'18px',
        screens: {
          sm: "100%",
          md: "100%",
          lg: "100%",
          xl: "1280px",
        },
      },
      fontFamily: {
       "Host_Grotesk":["Host Grotesk", "sans-serif"],
      },
      colors:{
        'mainBg':'#FEF8EB',
        'primaryColor':'#24221E',
        'secondaryColor':'#585653',
        'borderColor':'#E3DFD7',
        'cardbg':'#24221E',
        'spanColor':'#F4EAD8',
        'btnColor':'#D6AD60',
      },
      spacing:{
        '222':'222px',
        '322':'322px',
        '375':'375px',
        '408':'408px',
        '356':'356px',
        '517':'517px',
        '560':'560px',
        '566':'566px',
        '574':'574px',
        '600':'600px',
        '626':'626px',
        '640':'640px',
        '735':'735px',
        '772':'772px',
        '780':'780px',
        '802':'802px',
        '844':'844px',
        '850':'850px',
        '900':'900px',
        '1200':'1200px',
      },
      fontSize:{
        '22xl':'22px',
        '24xl': '24px',
        '26xl': '26px',
        '28xl':'28px',
        '30xl': '30px',
        '32xl': '32px',
        '36xl':'36px',
        '40xl':'40px',
        '42xl':'42px',
        '44xl':'44px',
        '48xl':'48px',
        '50xl':'50px',
        '52xl':'52px',
        '60xl':'60px',
        '72xl':'72px',
        '80xl':'80px',
        
      },
      lineHeight: {
        '8': '30px',
        '32':'32px',
        '34':'34px',
        '38':'38px',
        '40':'40px',
        '42':'42px',
        '44':'44px',
        '48':'48px',
        '50':'50px',
        '52':'52px',
        '54':'54px',
        '56':'56px',
        '60':'60px',
        '64':'64px',
        '68':'68px',
        '80':'80px',
        '90':'90px',
      },

      backgroundImage:{
        'bg_gradient':'linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))',
        'bg_slide':'linear-gradient(0deg, rgba(0, 0, 0, 0) 48.67%, rgba(0, 0, 0, 0.7) 100%)',
        'bg_gradient_1': 'linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.6) 75%, #000000 100%)',

      }
    },
  },
  plugins: [],
}
