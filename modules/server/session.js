import {v4 as uuidv4} from 'uuid';

const TEN_MINUETS = 1000 * 60 * 10;
const TEN_SECONDS = 1000 * 10;

export class SessionPool {
  constructor() {
    this.sessions = new Map();
    this.expireTime = TEN_MINUETS;
    this.garbageCollectDuration = TEN_MINUETS;
    this.garbageCollection();
  }

  garbageCollection() {
    const garbageCollect = () => {
      const now = Date.now();
      for (const [token, session] of this.sessions) {
        if (session.expireAt < now) this.sessions.delete(token);
      }
      setTimeout(garbageCollect, this.garbageCollectDuration);
    }
    garbageCollect();
  }

  createSession(obj) {
    const session = {
      obj,
      token: uuidv4(),
      expireAt: Date.now() + this.expireTime,
    };
    this.sessions.set(session.token, session);
    return session.token;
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

  refreshSession(token) {
    const session = this.getSession(token);
    if (session) {
      session.expireAt = Date.now() + this.expireTime;
    }
  }

  deleteSession(token) {
    this.sessions.delete(token);
  }
}
