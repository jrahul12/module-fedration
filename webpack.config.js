const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'fedration',

  exposes: {
    './ButtonComponent': './src/app/button/button.component.ts',
    './ButtonModule': './src/app/button/button.module.ts',
  },

  remotes: {
    child_federation_1: "child_federation_1@http://localhost:4201/remoteEntry.js"
  },

  shared: {
    '@angular/core': { singleton: true, strictVersion: true },
    '@angular/common': { singleton: true, strictVersion: true },
    '@angular/router': { singleton: true, strictVersion: true },
    '@angular/platform-browser': { singleton: true, strictVersion: true },
    'rxjs': { singleton: true }
  }

});
//hdhdhdhdh
//ggggg