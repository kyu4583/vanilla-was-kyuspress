import {v4 as uuidv4} from 'uuid';
import {PUBLIC_ROUTES} from "../config/PUBLIC_ROUTES.js";
import {STATUS_CODES} from "../modules/http/constants/status/STATUS-CODES.js";
import {HTTP_HEADERS} from "../modules/http/constants/HEADERS.js";

const TEN_HOURS = 1000 * 60 * 60 * 10;
const TEN_MINUTES = 1000 * 60 * 10;
const TEN_SECONDS = 1000 * 10;
const DEFAULT_MAX_SESSIONS = 10000;

export class SessionPool {
  constructor(maxSessions = DEFAULT_MAX_SESSIONS, expireTime = TEN_MINUTES, garbageCollectDuration = TEN_HOURS) {
    this.sessions = new Map();
    this.maxSessions = maxSessions;
    this.expireTime = expireTime;
    this.garbageCollectDuration = garbageCollectDuration;
    this.startGCInterval();
  }

  startGCInterval() {
    setInterval(this.garbageCollect, this.garbageCollectDuration);
  }

  garbageCollect = () => {
    const now = Date.now();
    for (const [token, session] of this.sessions) {
      if (session.expireAt < now)
        this.sessions.delete(token);
      else
        break;
    }
  }

  createSession(obj) {
    this.allocateSessionSpace();
    const session = {
      obj,
      token: uuidv4(),
      expireAt: Date.now() + this.expireTime,
    };
    this.sessions.set(session.token, session);
    return session.token;
  }

  allocateSessionSpace() {
    if (this.sessions.size > this.maxSessions) {
      this.garbageCollect();
      if (this.sessions.size > this.maxSessions) {
        const firstKey = this.sessions.keys().next().value;
        this.sessions.delete(firstKey);
      }
    }
  }

  authenticate(token) {
    const session = this.getSession(token);
    if (session) {
      if (session.expireAt > Date.now()) {
        this.refreshSession(token);
        return session.obj;
      }
    }
    this.deleteSession(token);
    return null;
  }

  getSession(token) {
    return this.sessions.get(token);
  }

  popSession(token) {
    const session = this.getSession(token);
    if (session) {
      this.sessions.delete(token);
    }
    return session;
  }

  refreshSession(token) {
    const session = this.popSession(token);
    if (session) {
      session.expireAt = Date.now() + this.expireTime;
      this.sessions.set(token, session);
    }
    else return null;
  }

  deleteSession(token) {
    this.sessions.delete(token);
  }

  middleware = async (req, res, next) => {
    const [route, method] = [req.destination, req.method];
    const isPublicRoute = PUBLIC_ROUTES[route] && PUBLIC_ROUTES[route].includes(method);
    const token = req.headers[HTTP_HEADERS.AUTHORIZATION];

    const handleNoToken = async () => {
      if (isPublicRoute) {
        req.headers[HTTP_HEADERS.AUTHORIZATION] = "unauthorized";
        await next();
      } else {
        const err = new Error();
        err.customCode = STATUS_CODES[302];
        err.customMessage = "Unauthorized";
        await next(err);
      }
    }

    const handleToken = async (token) => {
      const obj = this.authenticate(token);
      if (obj) {
        await next();
      } else {
        if (isPublicRoute) {
          req.headers[HTTP_HEADERS.AUTHORIZATION] = "unauthorized";
          await next();
        } else {
          const err = new Error();
          err.customCode = STATUS_CODES[302];
          err.customMessage = "Session Expired";
          await next(err);
        }
      }
    }

    if (token) {
      await handleToken(token);
    } else {
      await handleNoToken();
    }
  }
}
