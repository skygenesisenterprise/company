"use client";
import { t as CSPContext } from "./CSPContext-bs5zbymzfrqfdwke.js";
import * as React$1 from "react";
import { jsx } from "react/jsx-runtime";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/csp-provider/CSPProvider.mjs
/**
* Provides a default Content Security Policy (CSP) configuration for Base UI components that
* require inline `<style>` or `<script>` tags.
*
* Documentation: [Base UI CSP Provider](https://base-ui.com/react/utils/csp-provider)
*/
function CSPProvider(props) {
	const { children, nonce, disableStyleElements } = props;
	const contextValue = React$1.useMemo(() => ({
		nonce,
		disableStyleElements
	}), [nonce, disableStyleElements]);
	return /*#__PURE__*/ jsx(CSPContext.Provider, {
		value: contextValue,
		children
	});
}
//#endregion
export { CSPProvider as t };
