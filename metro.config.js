const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const MetroSymlinksResolver = require('@rnx-kit/metro-resolver-symlinks');

let extensions;
/* Add the most specific extensions to the beginning of the array */
switch (process.env.THEME) {
    case 'bikewale':
        extensions = [
            'bikewale.js',
            'bikewale.jsx',
            'js',
            'jsx',
            'ts',
            'tsx',
            'json',
            'svg',
        ];
        break;
    default:
        extensions = [
            'oxygen.js',
            'oxygen.jsx',
            'js',
            'jsx',
            'ts',
            'tsx',
            'json',
            'svg',
        ];
}

config.transformer = {
    ...config.transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
    assetPlugins: ['expo-asset/tools/hashAssetFiles'],
    getTransformOptions: async () => ({
        transform: {
            experimentalImportSupport: false,
            inlineRequires: true,
        },
    }),
};

config.resolver = {
    ...config.resolver,
    assetExts: config.resolver.assetExts.filter(ext => ext !== 'svg'),
    sourceExts: [...config.resolver.sourceExts, ...extensions],
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
    disableHierarchicalLookup: true,
    resolverMainFields: ['sbmodern', 'react-native', 'browser', 'main'],
    resolveRequest: MetroSymlinksResolver(),
};

module.exports = config;
