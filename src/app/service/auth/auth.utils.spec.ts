import AuthUtils from "./auth.utils";
import { describe, expect, it } from "vitest";

describe('AuthUtils tests', () => {

  it('getUserContextFromLocalStorage', () => {
    expect(AuthUtils.getUserContextFromLocalStorage()).toBeUndefined();
  });

});
