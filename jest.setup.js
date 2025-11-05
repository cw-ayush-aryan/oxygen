import Enzyme, { mount, render, shallow } from 'enzyme';
import Adapter from '@cfaester/enzyme-adapter-react-18';
//import 'jest-styled-components';
import React from 'react';
import { ThemeProvider } from 'styled-components';
import { createTheme } from './packages/core/src';
import TestRenderer from 'react-test-renderer';
import 'jsdom-global/register';

// React 18 Enzyme adapter
Enzyme.configure({ adapter: new Adapter() });
const shallowWithTheme = tree => {
    const WrappingThemeProvider = props => (
        <ThemeProvider theme={createTheme()}>{props.children}</ThemeProvider>
    );
    return shallow(tree, { wrappingComponent: WrappingThemeProvider });
};

const mountWithTheme = tree => {
    const WrappingThemeProvider = props => (
        <ThemeProvider theme={createTheme()}>{props.children}</ThemeProvider>
    );

    return mount(tree, { wrappingComponent: WrappingThemeProvider });
};

const createWithTheme = reactElement => {
    return TestRenderer.create(
        <ThemeProvider theme={createTheme()}>{reactElement}</ThemeProvider>
    );
};

// Make Enzyme functions available in all test files without importing
global.shallow = shallow;
global.render = render;
global.mount = mount;
global.shallowWithTheme = shallowWithTheme;
global.mountWithTheme = mountWithTheme;
global.createWithTheme = createWithTheme;
// eslint-disable-next-line no-undef
global.IntersectionObserver = jest.fn(function IntersectionObserverMock() {
    this.observe = jest.fn();
    this.unobserve = jest.fn();
    this.disconnect = jest.fn();
});
global.requestAnimationFrame = jest.fn();
global.ResizeObserver = jest.fn(function ResizeObserverMock() {
    this.observe = jest.fn();
    this.unobserve = jest.fn();
    this.disconnect = jest.fn();
});

jest.mock('./packages/core/src/StyleSheet');
