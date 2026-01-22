import onHeaders from 'on-headers';
import { makeTimings } from './lib/timings.js';

export default function serverTimings(_req, res, next) {
  const tms = makeTimings();
  tms.start('total');

  res.locals ??= {};
  res.locals.timings = tms;

  onHeaders(res, () => res.appendHeader('Server-Timing', tms.header()));
  next();
}

serverTimings.start = start;
serverTimings.end = end;

export function start(...args) {
  return (_req, res, next) => {
    res.locals?.timings?.start(...args);
    next();
  };
}

export function end(...args) {
  return (_req, res, next) => {
    res.locals?.timings?.end(...args);
    next();
  };
}
