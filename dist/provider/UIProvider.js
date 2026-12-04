"use client";
import { createContext as e, useContext as t } from "react";
import { jsx as n } from "react/jsx-runtime";
// src/provider/UIProvider.tsx
var r = e({});
function i({ linkComponent: e, children: t }) {
	return /* @__PURE__ */ n(r.Provider, {
		value: { linkComponent: e },
		children: t
	});
}
function a() {
	return t(r);
}
export { i as UIProvider, a as useUIContext };

//# sourceMappingURL=UIProvider.js.map