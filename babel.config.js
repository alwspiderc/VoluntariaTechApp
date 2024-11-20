module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: '.',
        alias: {
          '@components': './src/components',
          '@hooks': './src/hooks',
          '@routes': './src/routes',
          '@screens': './src/screens',
          '@theme': './src/theme',
          '@domain': './src/domain',
          '@api': './src/api',
          '@types': './src/types',
          '@infra': './src/infra',
          '@services': './src/services',
          '@enums': './src/enums',
          '@utils': './src/utils',
        },
      },
    ],
  ],
};
