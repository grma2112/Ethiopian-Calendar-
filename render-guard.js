/**
 * Prevents stale asynchronous page requests from replacing the active view.
 * Each render starts a new token. Only the newest token may commit UI updates.
 */
export function createRenderGuard(){
  let currentToken=0;
  return {
    begin(){return ++currentToken;},
    isCurrent(token){return token===currentToken;}
  };
}
