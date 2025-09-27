import fontWeights from './fontWeights';
import fontSizes from './fontSizes';

const typography = {
  fontFamily: '"Poppins", "Arial", "Helvetica", sans-serif',

  h1: {
    fontSize: fontSizes.h1,
    fontWeight: fontWeights.semiBold,
    lineHeight: 1.2,
  },
  h2: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semiBold,
    lineHeight: 1.25,
  },
  h3: {
    fontSize: fontSizes.h3,
    fontWeight: fontWeights.medium,
    lineHeight: 1.3,
  },
  h4: {
    fontSize: fontSizes.h4,
    fontWeight: fontWeights.medium,
    lineHeight: 1.35,
  },
  h5: {
    fontSize: fontSizes.h5,
    fontWeight: fontWeights.regular,
    lineHeight: 1.4,
  },
  h6: {
    fontSize: fontSizes.h6,
    fontWeight: fontWeights.medium,
    lineHeight: 1.5,
  },
  body1: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.regular,
  },
  body2: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.light,
  },
  subtitle1: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.regular,
  },
  subtitle2: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.regular,
  },
};

export default typography;
