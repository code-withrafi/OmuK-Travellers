const smoothEase = [0.22, 1, 0.36, 1];


export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: smoothEase
    }
  }
};


export const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -50
  },

  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: smoothEase
    }
  }
};


export const fadeRight = {
  hidden: {
    opacity: 0,
    x: 50
  },

  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: smoothEase
    }
  }
};


export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.94
  },

  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: smoothEase
    }
  }
};
