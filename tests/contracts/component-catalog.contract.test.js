import fs from 'fs';
import path from 'path';
import { parse } from '@babel/parser';
import React from 'react';

import * as publicApi from '../../src';
import DemoPage from '../../overview/src/components/DemoPage';
import {
    componentCatalog,
    componentCategories
} from '../../overview/src/data/componentCatalog';
import * as additionalPages from '../../overview/src/modules/additional';
import { componentRoutes } from '../../overview/src/modules/routes';
import { render, screen, within } from '../test-utils';

const repositoryRoot = path.resolve(__dirname, '../..');
const routesFile = path.join(repositoryRoot, 'overview/src/modules/routes.js');
const routesDirectory = path.dirname(routesFile);

function uniqueValues(values) {
    return new Set(values).size === values.length;
}

function resolveDeclaredExport(exportPath) {
    return exportPath.split('.').reduce(
        (current, segment, index) => index === 0 ? publicApi[segment] : current && current[segment],
        undefined
    );
}

function walkAst(node, visitor) {
    if (!node || typeof node !== 'object') {
        return;
    }

    visitor(node);
    Object.keys(node).forEach(key => {
        if (key === 'loc' || key === 'start' || key === 'end') {
            return;
        }
        const child = node[key];
        if (Array.isArray(child)) {
            child.forEach(item => walkAst(item, visitor));
        } else {
            walkAst(child, visitor);
        }
    });
}

function readRouteLoaderContract() {
    const source = fs.readFileSync(routesFile, 'utf8');
    const ast = parse(source, {
        sourceType: 'module',
        plugins: ['dynamicImport', 'jsx']
    });
    const moduleRequests = [];
    const additionalExportNames = [];

    walkAst(ast, node => {
        if (
            node.type === 'CallExpression' &&
            node.callee &&
            node.callee.type === 'Import' &&
            node.arguments[0] &&
            node.arguments[0].type === 'StringLiteral'
        ) {
            moduleRequests.push(node.arguments[0].value);
        }

        if (
            node.type === 'CallExpression' &&
            node.callee &&
            node.callee.type === 'Identifier' &&
            node.callee.name === 'loadAdditionalPage' &&
            node.arguments[0] &&
            node.arguments[0].type === 'StringLiteral'
        ) {
            additionalExportNames.push(node.arguments[0].value);
        }
    });

    return { moduleRequests, additionalExportNames };
}

function resolveLocalModule(request) {
    const absoluteBase = path.resolve(routesDirectory, request);
    const candidates = [
        absoluteBase,
        `${absoluteBase}.js`,
        `${absoluteBase}.jsx`,
        `${absoluteBase}.ts`,
        `${absoluteBase}.tsx`,
        path.join(absoluteBase, 'index.js'),
        path.join(absoluteBase, 'index.jsx'),
        path.join(absoluteBase, 'index.ts'),
        path.join(absoluteBase, 'index.tsx')
    ];

    return candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
}

function isRenderableComponent(component) {
    return typeof component === 'function' || Boolean(
        component && typeof component === 'object' && component.$$typeof
    );
}

describe('Overview component catalog contract', () => {
    it('uses unique, valid ids and paths with valid category references', () => {
        const categoryIds = componentCategories.map(category => category.id);
        const componentIds = componentCatalog.map(component => component.id);
        const componentPaths = componentCatalog.map(component => component.path);

        expect(uniqueValues(categoryIds)).toBe(true);
        expect(uniqueValues(componentIds)).toBe(true);
        expect(uniqueValues(componentPaths)).toBe(true);

        componentCatalog.forEach(component => {
            expect(component.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
            expect(component.path).toMatch(/^\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
            expect(categoryIds).toContain(component.categoryId);
            expect(component.exports.length).toBeGreaterThan(0);
            expect(
                fs.existsSync(path.resolve(repositoryRoot, component.source))
            ).toBe(true);
        });
    });

    it('creates one valid detail route for every catalog entry', () => {
        expect(componentRoutes).toHaveLength(componentCatalog.length);
        const routeIds = componentRoutes.map(route => route.id);
        const routePaths = componentRoutes.map(route => route.path);

        expect(uniqueValues(routeIds)).toBe(true);
        expect(uniqueValues(routePaths)).toBe(true);

        componentCatalog.forEach(component => {
            const route = componentRoutes.find(candidate => candidate.id === component.id);
            expect(route).toEqual(expect.objectContaining({
                id: component.id,
                path: component.path,
                exact: true
            }));
            expect(isRenderableComponent(route.component)).toBe(true);
        });
    });

    it('keeps every lazy module request and additional page export resolvable', () => {
        const { moduleRequests, additionalExportNames } = readRouteLoaderContract();
        const missingModules = moduleRequests.filter(request => !resolveLocalModule(request));
        const missingAdditionalExports = additionalExportNames.filter(
            exportName => !additionalPages[exportName]
        );

        expect(moduleRequests.length).toBeGreaterThan(0);
        expect(additionalExportNames.length).toBeGreaterThan(0);
        expect(missingModules).toEqual([]);
        expect(missingAdditionalExports).toEqual([]);
    });

    it('does not declare missing public exports', () => {
        const declaredExports = componentCatalog.flatMap(component =>
            component.exports.map(exportName => ({ componentId: component.id, exportName }))
        );
        const danglingExports = declaredExports.filter(declaration => {
            const exportValue = resolveDeclaredExport(declaration.exportName);
            return exportValue === null || exportValue === undefined;
        });

        expect(danglingExports).toEqual([]);
    });

    it('renders navigation links targeting the three standard DemoPage sections', () => {
        window.history.replaceState(
            {},
            '',
            '/xhm-ui-overview/button?source=contract'
        );
        render(<DemoPage location={{ pathname: '/button' }} />);

        const navigation = screen.getByRole('navigation', { name: '页内导航' });
        const sectionContract = [
            { id: 'overview', label: '概述' },
            { id: 'examples', label: '功能 Demo' },
            { id: 'api', label: 'Options / API' }
        ];

        expect(
            Array.from(document.querySelectorAll('section.docs-content-section')).map(
                section => section.id
            )
        ).toEqual(sectionContract.map(section => section.id));

        sectionContract.forEach(section => {
            const link = within(navigation).getByRole('link', { name: section.label });
            expect(link).toHaveAttribute(
                'href',
                `/xhm-ui-overview/button?source=contract#${section.id}`
            );
            expect(document.getElementById(section.id)).toHaveClass('docs-content-section');
        });

        window.history.replaceState({}, '', '/');
    });
});
