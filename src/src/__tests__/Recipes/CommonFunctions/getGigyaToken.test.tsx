import React, { useEffect, useState } from "react";
import { render, screen, act } from "@testing-library/react";
import { useGigya } from "@dxp-feed/gigya";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";

jest.mock("@dxp-feed/gigya");
jest.mock("next/navigation");
jest.mock("react-redux");

// Test component that exposes hook state and functions via props callbacks
function TestComponent({
  onIdTokenChange,
  onGetAccountInfo,
  onResetLoginParams,
}: {
  onIdTokenChange: (token: string | null) => void;
  onGetAccountInfo: (
    getAccountInfo: () => Promise<{ idToken: string; uid: string }>
  ) => void;
  onResetLoginParams: (resetFn: () => void) => void;
}) {
  const { idToken, getAccountInfo, resetLoginParams } = useGigyaToken();

  // Notify parent test about idToken changes
  useEffect(() => {
    onIdTokenChange(idToken);
  }, [idToken, onIdTokenChange]);

  useEffect(() => {
    onGetAccountInfo(getAccountInfo);
  }, [getAccountInfo, onGetAccountInfo]);

  useEffect(() => {
    onResetLoginParams(() => resetLoginParams());
  }, [resetLoginParams, onResetLoginParams]);

  return <div>TestComponent</div>;
}

describe("useGigyaToken with TestComponent", () => {
  let mockGigya: any;
  let mockDispatch: jest.Mock;
  let mockPush: jest.Mock;
  let mockRefresh: jest.Mock;

  beforeEach(() => {
    mockDispatch = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(mockDispatch);

    mockPush = jest.fn();
    mockRefresh = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      refresh: mockRefresh,
    });

    mockGigya = {
      accounts: {
        getAccountInfo: jest.fn(),
      },
    };

    sessionStorage.clear();
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  it("initializes idToken as null", () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: null, isLoaded: false });

    let idTokenValue: string | null = "initial";
    render(
      <TestComponent
        onIdTokenChange={(token) => {
          idTokenValue = token;
        }}
        onGetAccountInfo={() => {}}
        onResetLoginParams={() => {}}
      />
    );

    expect(idTokenValue).toBeNull();
  });

  it("returns cached token if valid", async () => {
    const cachedToken = "cached-token";
    const cachedUid = "cached-uid";
    const now = Date.now();

    sessionStorage.setItem(
      "gigya_uid_cache",
      JSON.stringify({
        idToken: cachedToken,
        uid: cachedUid,
        cachedAt: now,
      })
    );

    (useGigya as jest.Mock).mockReturnValue({
      gigya: mockGigya,
      isLoaded: true,
    });

    let idTokenValue: string | null = null;
    let getAccountInfoFn: () => Promise<{
      idToken: string;
      uid: string;
    }> = async () => ({ idToken: "", uid: "" });

    render(
      <TestComponent
        onIdTokenChange={(token) => {
          idTokenValue = token;
        }}
        onGetAccountInfo={(fn) => {
          getAccountInfoFn = fn;
        }}
        onResetLoginParams={() => {}}
      />
    );

    await act(async () => {
      const info = await getAccountInfoFn();
      expect(info.idToken).toBe(cachedToken);
      expect(info.uid).toBe(cachedUid);
    });

    expect(idTokenValue).toBe(cachedToken);
    expect(mockGigya.accounts.getAccountInfo).not.toHaveBeenCalled();
  });

  it("fetches token from gigya if no valid cache", async () => {
    (useGigya as jest.Mock).mockReturnValue({
      gigya: mockGigya,
      isLoaded: true,
    });

    const gigyaResponse = {
      errorCode: 0,
      id_token: "fetched-token",
      uid: "fetched-uid",
    };

    mockGigya.accounts.getAccountInfo.mockImplementation(
      ({ callback }: any) => {
        callback(gigyaResponse);
      }
    );

    let idTokenValue: string | null = null;
    let getAccountInfoFn: () => Promise<{
      idToken: string;
      uid: string;
    }> = async () => ({ idToken: "", uid: "" });

    render(
      <TestComponent
        onIdTokenChange={(token) => {
          idTokenValue = token;
        }}
        onGetAccountInfo={(fn) => {
          getAccountInfoFn = fn;
        }}
        onResetLoginParams={() => {}}
      />
    );

    await act(async () => {
      const info = await getAccountInfoFn();
      expect(info.idToken).toBe("fetched-token");
      expect(info.uid).toBe("fetched-uid");
    });

    expect(idTokenValue).toBe("fetched-token");

    const cached = JSON.parse(sessionStorage.getItem("gigya_uid_cache")!);
    expect(cached.idToken).toBe("fetched-token");
    expect(cached.uid).toBe("fetched-uid");
  });

  it("resolves with empty token if gigya not loaded", async () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: null, isLoaded: false });

    let idTokenValue: string | null = null;
    let getAccountInfoFn: () => Promise<{
      idToken: string;
      uid: string;
    }> = async () => ({ idToken: "", uid: "" });

    render(
      <TestComponent
        onIdTokenChange={(token) => {
          idTokenValue = token;
        }}
        onGetAccountInfo={(fn) => {
          getAccountInfoFn = fn;
        }}
        onResetLoginParams={() => {}}
      />
    );

    await act(async () => {
      const info = await getAccountInfoFn();
      expect(info.idToken).toBe("");
      expect(info.uid).toBe("");
    });

    expect(idTokenValue).toBeNull();
  });

  it("resetLoginParams navigates, refreshes and dispatches toast", () => {
    (useGigya as jest.Mock).mockReturnValue({ gigya: null, isLoaded: false });

    let resetFn = () => {};

    render(
      <TestComponent
        onIdTokenChange={() => {}}
        onGetAccountInfo={() => {}}
        onResetLoginParams={(fn) => {
          resetFn = fn;
        }}
      />
    );

    act(() => {
      resetFn();
    });

    expect(mockPush).toHaveBeenCalledWith("/");
    expect(mockRefresh).toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "toastMessage/setToastMessage",
      payload: {
        message: "Session Timeout Please login again",
        status: "other",
      },
    });
  });
});
