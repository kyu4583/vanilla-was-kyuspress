export class RouterMap extends Map {
    addRouter(router) {
        this.set(router.domainPath, router);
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