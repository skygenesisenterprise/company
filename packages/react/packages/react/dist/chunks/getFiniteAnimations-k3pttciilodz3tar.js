"use client";
//#region ../../../../node_modules/.pnpm/@base-ui+react@1.10.0_@date-fns+tz@1.5.0_@types+react@18.3.5_date-fns@4.4.0_react-dom@19.2.7_react@19.2.7__react@19.2.7/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function isFiniteAnimation(animation) {
	const timing = animation.effect?.getTiming();
	return timing?.duration !== Infinity && timing?.iterations !== Infinity;
}
/**
* Excludes infinite animations, whose finished promises never resolve while they run.
*/
function getFiniteAnimations(element, options) {
	return element.getAnimations(options).filter(isFiniteAnimation);
}
//#endregion
export { isFiniteAnimation as n, getFiniteAnimations as t };
