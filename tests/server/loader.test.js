'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { SIMULATIONS } = require('../../server/site');

const PUBLIC_JS_DIR = path.join(__dirname, '../../public/js');
const LOADER_PATH = path.join(PUBLIC_JS_DIR, 'greenhouse.js');
const LOADER_SOURCE = fs.readFileSync(LOADER_PATH, 'utf8');

function extractRouteModules(source) {
    const match = source.match(/const ROUTE_MODULES\s*=\s*\{([\s\S]*?)\};/);
    assert.ok(match, 'ROUTE_MODULES map should be defined in public/js/greenhouse.js');
    const routes = new Map();
    const entryRegex = /'([^']+)':\s*\(\)\s*=>\s*import\('\.\/([^']+)'\)/g;
    let entry;
    while ((entry = entryRegex.exec(match[1])) !== null) {
        routes.set(entry[1], entry[2]);
    }
    return routes;
}

const ROUTE_MODULES = extractRouteModules(LOADER_SOURCE);

test('ES module entry point uses local root base URL without legacy globals or loadScript', () => {
    assert.ok(LOADER_SOURCE.includes("import { GreenhouseUtils } from './GreenhouseUtils.js';"));
    assert.ok(LOADER_SOURCE.includes("GreenhouseUtils.appState.baseUrl = '/';"));
    assert.ok(!LOADER_SOURCE.includes('window.GreenhouseSiteConfig'));
    assert.ok(!LOADER_SOURCE.includes('loadScript'));
    const pkg = JSON.parse(fs.readFileSync(path.join(PUBLIC_JS_DIR, 'package.json'), 'utf8'));
    assert.equal(pkg.type, 'module');
});

const EXPECTED = [
    ['/books', 'books.js'],
    ['/news', 'news.js'],
    ['/quizzes', 'quizzes.js'],
    ['/models', 'models.js'],
    ['/tech', 'tech.js'],
    ['/schedule', 'scheduler.js'],
    ['/dna', 'dna_repair.js'],
    ['/rna', 'rna_repair.js'],
    ...SIMULATIONS
        .filter(sim => !['dna', 'rna'].includes(sim.key))
        .map(sim => [sim.path, `${sim.key}.js`])
];

for (const [route, moduleFile] of EXPECTED) {
    test(`ES module entry maps ${route} to compiled ${moduleFile}`, () => {
        assert.equal(ROUTE_MODULES.get(route), moduleFile);
        const compiledPath = path.join(PUBLIC_JS_DIR, moduleFile);
        assert.ok(fs.existsSync(compiledPath), `${compiledPath} should exist after build`);
    });
}

test('optional effects and mobile modules exist in public/js', () => {
    assert.ok(fs.existsSync(path.join(PUBLIC_JS_DIR, 'effects.js')));
    assert.ok(fs.existsSync(path.join(PUBLIC_JS_DIR, 'GreenhouseMobile.js')));
});

test('content-only pages are not mapped to application modules', () => {
    for (const route of ['/', '/videos', '/inspiration']) {
        assert.equal(ROUTE_MODULES.has(route), false, `${route} should not map an app module`);
    }
});
