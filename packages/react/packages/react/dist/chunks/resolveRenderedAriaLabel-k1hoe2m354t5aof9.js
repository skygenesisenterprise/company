"use client";
import { t as unwrapLazyRenderProp } from "./useRenderElement-m9vv1g9vfy3pnqr5.js";
import * as React$1 from "react";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/internals/resolveRenderedAriaLabel.mjs
/**
* Resolves an element's `aria-label` using the same precedence as `useRenderElement`, where a
* render element's own props win over the component's. Render callbacks are opaque and are
* expected to keep the `aria-labelledby` passed to them in sync with any `aria-label` they add.
*
* @internal
*/
function resolveRenderedAriaLabel(props) {
	const render = unwrapLazyRenderProp(props.render);
	if (/*#__PURE__*/ React$1.isValidElement(render)) {
		const renderProps = render.props;
		if (Object.hasOwn(renderProps, "aria-label")) return renderProps["aria-label"];
	}
	return props["aria-label"];
}
//#endregion
export { resolveRenderedAriaLabel as t };
