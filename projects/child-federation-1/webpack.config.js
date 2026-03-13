const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'child_federation_1',

  remotes: {
    fedration: 'fedration@http://localhost:4200/remoteEntry.js',
  },

  exposes: {
    './RemoteModule': './projects/child-federation-1/src/app/remote-entry/remote-entry.module.ts',
  },

  shared: {
    '@angular/core': { singleton: true, strictVersion: true },
    '@angular/common': { singleton: true, strictVersion: true },
    '@angular/router': { singleton: true, strictVersion: true },
    '@angular/platform-browser': { singleton: true, strictVersion: true },
    'rxjs': { singleton: true },
  },
});
