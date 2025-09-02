import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/global-config';

// ----------------------------------------------------------------------

const imagePath = (name) => `${CONFIG.assetsDir}/assets/images/menu/${name}`;

export const pageLinks = [
  {
    subheader: 'E-learning',
    coverUrl: imagePath('e-learning.webp'),
    items: [
      { title: 'Landing', path: paths.eLearning.root },
      { title: 'Courses', path: paths.eLearning.courses },
      { title: 'Course', path: paths.eLearning.course },
      { title: 'Posts', path: paths.eLearning.posts },
      { title: 'Post', path: paths.eLearning.post },
      { title: 'About', path: paths.eLearning.about },
      { title: 'Contact', path: paths.eLearning.contact },
    ],
  },
  {
    subheader: 'Common',
    items: [
      { title: 'Sign in (split)', path: paths.split.signIn },
      { title: 'Sign up (split)', path: paths.split.signUp },
      { title: 'Sign in (centered)', path: paths.centered.signIn },
      { title: 'Sign up (centered)', path: paths.centered.signUp },
      { title: 'Sign in (illustration)', path: paths.illustration.signIn },
      { title: 'Sign up (illustration)', path: paths.illustration.signUp },
      { title: 'Reset password', path: paths.resetPassword },
      { title: 'Update password', path: paths.updatePassword },
      { title: 'Verify', path: paths.verify },
      { title: '404 error', path: paths.page404 },
      { title: '500 error', path: paths.page500 },
      { title: 'Maintenance', path: paths.maintenance },
      { title: 'Coming soon', path: paths.comingsoon },
      { title: 'Pricing cards', path: paths.pricingCards },
      { title: 'Pricing columns', path: paths.pricingColumns },
      { title: 'Payment', path: paths.payment },
      { title: 'Support', path: paths.support },
    ],
  },
];

export const navData = [
  { title: 'Home', path: '/' },
  { title: 'About Us', path: paths.eLearning.about },
  { title: 'Contact', path: paths.eLearning.contact },
];
