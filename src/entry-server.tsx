import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import {
  PUBLIC_ROUTES,
  buildStructuredDataGraph,
  getRouteSeoMeta,
} from './data/seoConfig';

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes devOverlay={false} />
      </StaticRouter>
    </React.StrictMode>
  );
}

export { PUBLIC_ROUTES, buildStructuredDataGraph, getRouteSeoMeta };
