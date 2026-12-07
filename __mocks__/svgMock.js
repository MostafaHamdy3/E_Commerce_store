// SVGs are compiled to components by react-native-svg-transformer in Metro;
// Jest doesn't use Metro, so render a plain placeholder instead.
const React = require('react');
const { View } = require('react-native');

const SvgMock = (props) => React.createElement(View, props);

module.exports = SvgMock;
module.exports.default = SvgMock;
