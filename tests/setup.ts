import { clearPatternMatcherCache } from '../src/codeowners';

/**
 * Structural test isolation: clears the pattern-matcher cache after every test
 * so no case can leak matcher state into another, without each test file having
 * to remember to do it.
 */
afterEach(() => {
  clearPatternMatcherCache();
});
