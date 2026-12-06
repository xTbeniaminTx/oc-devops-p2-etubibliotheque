// utilisé seulement par la version instrumentée du front (cibles build-e2e et serve-e2e)
// chaque fichier de src/app reçoit des compteurs, relevés par Cypress pendant les tests
const path = require('path');

module.exports = {
  module: {
    rules: [
      {
        test: /\.ts$/,
        loader: '@jsdevtools/coverage-istanbul-loader',
        options: { esModules: true },
        // après la compilation TypeScript d'Angular
        enforce: 'post',
        include: path.join(__dirname, '..', 'src', 'app'),
        exclude: [/\.spec\.ts$/, /node_modules/],
      },
    ],
  },
};
