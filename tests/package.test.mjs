import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { AppShell, Page, Masthead, Main, Button, DataTable, EmptyState, ErrorState, StatusBadge } from 'ims-ui-kit';

const e = React.createElement;
test('packaged shell renders a host-provided menu and the canonical page', () => {
  const html = renderToStaticMarkup(e(AppShell, {
    nav: [{ label:'Register', icon:'dashboard', to:'/register' }],
    user: { name:'Preview user' }, roleLabel:'Staff', currentPath:'/register',
  }, e(Page, {}, e(Masthead,{title:'Records'}), e(Main,{}, e(Button,{variant:'main'},'Save')))));
  assert.match(html, /ds-menu/);
  assert.match(html, /aria-current="page"/);
  assert.match(html, /ds-masthead/);
  assert.match(html, /ds-btn-main/);
  assert.doesNotMatch(html, /Logout/); // no logout action invented by the kit
});

test('table rows, empty, error and status produce distinct markup', () => {
  const columns = [{ key:'name',header:'Name',cell:row=>row.name }];
  const filled = renderToStaticMarkup(e(DataTable,{columns, rows:[{id:1,name:'Test row'}],rowKey:r=>r.id}));
  assert.match(filled,/Test row/);
  const empty = renderToStaticMarkup(e(DataTable,{columns,rows:[],rowKey:r=>r.id,empty:e(EmptyState,{title:'No records'})}));
  assert.match(empty,/No records/);
  const error = renderToStaticMarkup(e(ErrorState,{title:'Failed'}));
  assert.match(error,/role="alert"/);
  assert.match(renderToStaticMarkup(e(StatusBadge,{status:'success'},'Completed')),/ds-status-success/);
});

test('packaged stylesheet includes canonical brand and shell styles', () => {
  const css = readFileSync(new URL(import.meta.resolve('ims-ui-kit/styles.css')),'utf8');
  assert.match(css, /#1d2560/);
  assert.match(css, /#c59b45/);
  assert.match(css, /\.ds-menu/);
  assert.match(css, /Archivo/);
});
