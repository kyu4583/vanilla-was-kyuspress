export class RouterMap extends Map {
  constructor() {
    super();
  }

  addRouter(router) {
    this.set(router.domainPath, router);
  }

  set(key, value) {
    value.parentMap = this;
    return super.set(key, value);
  }

  get(requestPath) {
    for (const [domainPath, router] of this) {
      if (requestPath.startsWith(domainPath)) {
        return router;
      }
    }
    return null;
  }

  has(requestPath) {
    return this.get(requestPath) !== null;
  }
}
