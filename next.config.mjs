export default {
  devIndicators: false,
  ...(process.env.PAGES_BASE_PATH !== undefined && {
    output: 'export',
    basePath: process.env.PAGES_BASE_PATH,
  }),
};
