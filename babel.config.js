module.exports = api => {
    if (process.env['PROJECT'] === 'native') {
        let nativeThemePath;
        switch (process.env['THEME']) {
            case 'bikewale':
                nativeThemePath =
                    './packages/native/src/theme/theme.bikewale.js';
                break;
            default:
                nativeThemePath = './packages/native/src/theme/theme.js';
        }

        api.cache(true);
        return {
            presets: ['babel-preset-expo'],
            plugins: [
                ['@babel/plugin-transform-private-methods', { loose: true }],
                [
                    'module-resolver',
                    {
                        root: ['./'],
                        alias: {
                            '@oxygen/native-theme': nativeThemePath,
                        },
                    },
                ],
                'react-native-reanimated/plugin',
            ],
        };
    }
    api.cache(false);
    const isTest = process.env['NODE_ENV'] === 'test';

    const presets = [
        [
            '@babel/preset-env',
            isTest
                ? {
                      targets: {
                          node: 'current',
                      },
                  }
                : {
                      targets: {
                          esmodules: true, //NOTE: To ship ES6 code
                      },
                      useBuiltIns: 'usage',
                      corejs: 3,
                      modules: false,
                  },
        ],
        '@babel/preset-react',
        '@babel/preset-typescript',
    ];

    const plugins = [
        '@babel/plugin-transform-runtime',
        '@babel/plugin-proposal-class-properties',
        [
            'transform-react-remove-prop-types',
            {
                mode: 'wrap',
                ignoreFilenames: ['node_modules'],
            },
        ],
        [
            'babel-plugin-styled-components',
            {
                displayName: false,
                pure: true,
            },
        ],
        [
            'babel-plugin-transform-theme-classes',
            {
                prefix: 'o',
            },
        ],
    ];

    return { presets, plugins, sourceType: 'unambiguous' };
};
